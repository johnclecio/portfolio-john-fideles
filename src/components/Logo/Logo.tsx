import styles from "./Logo.module.css";    


export default function Logo(){
    return (

        <div className={styles.logo}>

            <svg className={styles.icone} viewBox="0 0 48 48" role="img" aria-label="Logo JF">
                <defs>
                <linearGradient id="logoGradiente"> 

                <stop offset="0%" stopColor="#7c3aed"/>
                <stop offset="100%" stopColor="#2563eb"/>
                </linearGradient>

                </defs>
                <rect x="0" y="0" width="48" height="48" rx="12" fill="url(#logoGradiente)"/> 
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="bold">
                    JF
                </text>
            </svg>
            <div className={styles.nome}>
                <span>JOHN</span>
                <span className={styles.sobrenome}>FIDELES</span>
            </div>
        </div>
    )
}