import Habilidade from "@/components/Habilidade/Habilidade";
import  type { Metadata } from "next";



export const metadata: Metadata = {
    title: "Habilidade"
};

export default function HabilidadePage() {
    return <Habilidade />
}
