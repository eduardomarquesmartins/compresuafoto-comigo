import type { ReactNode } from "react";
import { Cormorant_Garamond } from "next/font/google";
import "./layout.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

export default function CelebrationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div data-celebrations className={cormorant.variable}>
      {children}
    </div>
  );
}
