import type { Metadata } from "next";
import CelebrationPage from "@/components/celebrations/CelebrationPage";

export const metadata: Metadata = {
  title: "Vídeo de casamento | Feerfilmes",
  description: "Filmes de casamento para reviver cada emoção. Assista ao portfólio e conheça os pacotes de vídeo a partir de R$ 3.500.",
};

export default function Page() {
  return <CelebrationPage slug="videoscasamentos" />;
}
