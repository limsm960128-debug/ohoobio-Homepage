'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ProductImage({
  src,
  productName,
  placeholderLabel,
}: {
  src: string;
  productName: string;
  placeholderLabel: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className="w-full aspect-square bg-forest-50 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-forest-200">
        <span className="text-forest-300 text-4xl">🌿</span>
        <span className="text-forest-500 font-semibold mt-2 text-sm">{productName}</span>
        <span className="text-stone-400 text-xs mt-1">{placeholderLabel}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-forest-50">
      <Image
        src={src}
        alt={productName}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
        onError={() => setErrored(true)}
      />
    </div>
  );
}
