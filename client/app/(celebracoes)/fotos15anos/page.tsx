import type { Metadata } from "next";
import CelebrationPage from "@/components/celebrations/CelebrationPage";

export const metadata: Metadata = {
  title: "Fotografia de 15 anos | Feerfilmes",
  description: "Fotografia de 15 anos para guardar cada detalhe da celebração. Veja fotos, pacotes e adicionais, com coberturas a partir de R$ 2.700.",
};

export default function Page() {
  return <CelebrationPage slug="fotos15anos" />;
}
