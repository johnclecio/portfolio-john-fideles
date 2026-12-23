import styles from "./Logo.module.css";    
import Link from "next/link";

export default function Logo(){
    return (

        <Link href="/" className={styles.logo}>

            <svg className={styles.icone} viewBox="0 0 48 48" role="img" aria-label="Logo JF">
                <defs>
                <linearGradient id="letraGradiente" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>

                </defs>
                <rect x="0" y="0" width="48" height="48" rx="12" fill="url(#logoGradiente)"/> 
                <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="url(#letraGradiente)"
                    fontWeight="bold"
                    fontStyle="italic"
                    fontSize="20"
                    fontFamily="var(--fonte-titulo), sans-serif"
                    >
                    JF
                </text>
            </svg>
            <div className={styles.nome}>
                <span>JOHN</span>
                <span className={styles.sobrenome}>FIDELES</span>
            </div>
        </Link>
    )
}