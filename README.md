# 오호바이오 (OhooBio) 홈페이지

자연친화적 친환경 방제 및 농자재 기업 **오호바이오**의 공식 홈페이지입니다.
화학적 살생 없이 스위스 주파수 기술로 인간과 자연이 공존하는 농업 환경을 설계합니다.

## 기술 스택

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — 디자인 시스템 (Forest Green / Earth Brown 팔레트)
- **next-intl** — 다국어 지원 (한국어 / English / 中文)
- **framer-motion** — 애니메이션
- **lucide-react** — 아이콘
- **nodemailer** — 문의 폼 이메일 발송
- 배포: **Vercel** + **GitHub** 연동

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/[locale]` | 메인(홈) — Hero, 핵심가치, 제품, 언론보도, 판매채널, 문의 폼 |
| `/[locale]/company` | 회사소개 — 철학, 회사정보, 미션·비전, SNS |
| `/[locale]/products` | 제품소개 — 7개 제품 카드 + 카테고리 필터 |
| `/[locale]/solutions` | 솔루션 — 4단계 프로세스, 적용대상, 사례 |
| `/[locale]/faq` | 자주 묻는 질문 — 아코디언 |
| `/api/contact` | 문의 폼 이메일 발송 (Serverless) |

`locale`은 `ko`(기본) / `en` / `zh` 입니다.

## 로컬 개발

```bash
npm install
cp .env.example .env.local   # 환경 변수 입력
npm run dev                  # http://localhost:3000
```

## 환경 변수

`.env.example` 참고. Vercel 대시보드 → Settings → Environment Variables 에 동일하게 등록합니다.

| 변수 | 설명 |
| --- | --- |
| `EMAIL_USER` | 네이버 메일 발송 계정 |
| `EMAIL_PASS` | 네이버 앱 비밀번호 |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 측정 ID (선택) |

> 네이버 앱 비밀번호: 네이버 로그인 → 보안설정 → 2단계 인증 → 애플리케이션 비밀번호 발급

## 제품 이미지 교체

`public/images/products/` 폴더에 아래 파일명으로 이미지를 추가하면 자동 반영됩니다.
(파일이 없으면 친환경 플레이스홀더가 표시됩니다.)

```
ostoper.jpg / ostoper-f.jpg / okiper.jpg / ssaestop.jpg / baemstop.jpg / healthb.jpg / healthp.jpg
```

## 배포 (Vercel)

1. GitHub 레포지토리에 push
2. [vercel.com](https://vercel.com) → Import Project → 레포 선택
3. Framework: Next.js 자동 감지
4. Environment Variables 입력 후 Deploy
