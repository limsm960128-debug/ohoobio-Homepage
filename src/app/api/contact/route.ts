import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { name, phone, area, damageTypes, message } = await req.json();

    if (!name || !phone) {
      return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('EMAIL_USER / EMAIL_PASS 환경 변수가 설정되지 않았습니다.');
      return NextResponse.json({ error: '메일 설정 오류' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: 'naver',
      host: 'smtp.naver.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'OhooBio@naver.com',
      subject: `[오호바이오 홈페이지] 맞춤 솔루션 상담 신청 — ${name}`,
      html: `
        <h2>홈페이지 상담 신청</h2>
        <table cellpadding="8" style="border-collapse:collapse;">
          <tr><td><b>이름</b></td><td>${name}</td></tr>
          <tr><td><b>연락처</b></td><td>${phone}</td></tr>
          <tr><td><b>농경지 면적</b></td><td>${area || '미입력'}</td></tr>
          <tr><td><b>피해 유형</b></td><td>${
            Array.isArray(damageTypes) && damageTypes.length ? damageTypes.join(', ') : '미선택'
          }</td></tr>
          <tr><td><b>문의 내용</b></td><td>${message || '없음'}</td></tr>
        </table>
      `,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('이메일 전송 실패:', error);
    return NextResponse.json({ error: '이메일 전송 실패' }, { status: 500 });
  }
}
