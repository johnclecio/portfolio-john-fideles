import Image from "next/image";
import styles from './FotoArco.module.css';


type FotoArcoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export default function FotoArco({ src, alt, width, height }: FotoArcoProps) {
  return (
    <div className={styles.arco}>
      <Image className={styles.heroPerfil} src={src} alt={alt} width={width} height={height} />
    </div>
  );
}