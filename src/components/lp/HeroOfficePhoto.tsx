"use client";

import Image from "next/image";
import { useState } from "react";

export default function HeroOfficePhoto() {
  const [ready, setReady] = useState(false);

  return (
    <picture className="hero-photo-office absolute inset-0" data-ready={ready}>
      <source media="(max-width: 767px)" srcSet="/images/company-exterior-960x720.avif" />
      <Image
        src="/images/company-exterior-1600x1200.avif"
        fetchPriority="low"
        onLoad={(event) => setReady(event.currentTarget.naturalWidth > 0)}
        onError={() => setReady(false)}
        alt="株式会社外山建設の会社外観"
        fill
        className="object-cover object-center"
      />
    </picture>
  );
}
