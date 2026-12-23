
import styles from "./JanelaCodigo.module.css";


export default function JanelaCodigo(){

    return (
        <div className={styles.janela}>
      <div className={styles.barra}>
        <span className={styles.bolinhaVermelha} />
        <span className={styles.bolinhaAmarela} />
        <span className={styles.bolinhaVerde} />
        <span className={styles.arquivo}>john-fideles.tsx</span>
      </div>
      <pre className={styles.codigo}>
        <code>{`const developer = {
  name: 'John Fideles',
  role: 'Front-End Developer',
  stack: ['React', 'Next.js', 'TypeScript'],
  foco: 'UI / UX & Performance',
  paixao: 'Criar experiências únicas',
};`}</code>
      </pre>
      <div className={styles.rodape}>
        <span>main</span>
        <span>TypeScript</span>
        <span>Prettier</span>
        <span>UTF-8</span>
      </div>
    </div>
    );
}