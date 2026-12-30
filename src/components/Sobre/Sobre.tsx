import FotoArco from "../FotoArco/FotoArco";
import styles from "./Sobre.module.css";


export default function Sobre(){
    return(
        <section className={styles.mainSobre}>
            <div className={styles.mainSobreTitulo}>
            <h1 className={styles.titulo}>
                <span>Sobre</span>
                <span className={styles.subTitulo}>Mim</span>
             </h1>
             <svg viewBox="0 0 300 20" className={styles.onda} aria-hidden="true">
                <defs>
                    <linearGradient id="ondaDegrade" x1="0" x2="1">
                    <stop offset="0%" stopColor="#db2777" />
                    <stop offset="50%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                </defs>
                <path d="M0 14 Q 75 2, 150 10 T 300 4" fill="none" stroke="url(#ondaDegrade)" strokeWidth="4" strokeLinecap="round" />
                </svg>
               <p className={styles.mainText}>
                John Fideles — estudante de Engenharia de Software se formando{" "}
                <span className={styles.mainTextLegend}>dev front-end júnior</span>
                </p>
             

            </div>
            <div className={styles.mainSobreFoto}>
                <FotoArco src="/sobre.webp" alt="John de braços cruzados" width={647} height={984} />
            </div>

            <div className={styles.mainSobreSonhos}>
                <h2>Sonhos profissionais</h2>
                <span className={styles.mainTextLegend}>Onde quero Chegar -</span>
                

            </div>
            
        </section>
    )
}