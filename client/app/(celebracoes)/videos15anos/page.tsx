import type { Metadata } from "next";
import CelebrationPage from "@/components/celebrations/CelebrationPage";

export const metadata: Metadata = {
  title: "Vídeo de 15 anos | Feerfilmes",
  description: "Uma história de 15 anos com linguagem cinematográfica. Assista ao teaser e conheça os pacotes de vídeo a partir de R$ 2.300.",
};

export default function Page() {
  return <CelebrationPage slug="videos15anos" />;
}
