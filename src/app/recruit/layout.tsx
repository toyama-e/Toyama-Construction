import type { Metadata } from "next";
import { RECRUITMENT } from "@/constants/recruitment";
import { SITE_URL } from "@/constants/site";

const recruitImageUrl = `${SITE_URL}/images/og-recruit.jpg`;
const recruitImageAlt = "ダンプの前に立つ外山建設の社長と役員";
const salary = RECRUITMENT.summary.find((item) => item.label === "給与")?.value;
const recruitTitle = `新潟県三条市の${RECRUITMENT.jobTitle}求人（${RECRUITMENT.employmentType}・未経験歓迎）｜外山建設`;
const recruitDescription = `新潟県三条市の外山建設で${RECRUITMENT.jobTitle}（${RECRUITMENT.employmentType}）を募集しています。未経験歓迎・${salary}・資格取得支援あり。LINEで応募・相談できます。`;

export const metadata: Metadata = {
  title: recruitTitle,
  description: recruitDescription,
  alternates: {
    canonical: "/recruit",
  },
  openGraph: {
    title: recruitTitle,
    description: recruitDescription,
    url: `${SITE_URL}/recruit`,
    siteName: "株式会社 外山建設",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: recruitImageUrl,
        width: 1200,
        height: 630,
        alt: recruitImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: recruitTitle,
    description: recruitDescription,
    images: [{ url: recruitImageUrl, alt: recruitImageAlt }],
  },
};

export default function RecruitLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
