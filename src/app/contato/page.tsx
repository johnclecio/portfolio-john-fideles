import Contato from "@/components/Contato/Contato";
import type { Metadata } from "next";




export const metadata: Metadata = {
    title: "Contato"
};

export default function ContatoPage(){
    return <Contato />
}