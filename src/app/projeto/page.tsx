import type { Metadata } from "next";
import Projeto from "@/components/Projeto/Projeto";



export const metadata: Metadata = {
    title: "Projeto",
};

export default function ProjetoPage() {
    return <Projeto />;
}