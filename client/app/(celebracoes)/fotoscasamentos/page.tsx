import type { Metadata } from "next";
import CelebrationPage from "@/components/celebrations/CelebrationPage";

export const metadata: Metadata = {
  title: "Fotografia de casamento | Feerfilmes",
  description: "Fotografia de casamento com um olhar sensível. Conheça o portfólio, os quatro pacotes de cobertura e os valores a partir de R$ 3.000.",
};

export default function Page() {
  return <CelebrationPage slug="fotoscasamentos" />;
}
