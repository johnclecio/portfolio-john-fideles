import type { Metadata } from "next";
import Sobre from "@/components/Sobre/Sobre";

export const metadata: Metadata = {
  title: "Sobre Mim",
};

export default function SobrePage() {
  return <Sobre />;
}