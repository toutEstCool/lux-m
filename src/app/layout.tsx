import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Header } from "@/widgets/header";
import { AgeModal } from "@/widgets/age-modal";
import { cookies } from "next/headers";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title:
    "Эротический массаж в Алмате: анкеты массажисток, услуги салонов — Luxury Massage",
  description:
    "Эротический массаж в Алмате — объявления частных массажисток и большой каталог салонов. Контакты и адреса, цены на услуги. Достоверные фото и видео. Удобный поиск!",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const ageConfirmed = cookieStore.get("ageConfirmed");

  return (
    <html lang="ru">
      <body
        className={`${roboto.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <main className="min-h-svh">
          {!ageConfirmed && <AgeModal />}
          <Header />
          {children}
        </main>
      </body>
    </html>
  );
}
