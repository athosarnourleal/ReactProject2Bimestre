import { Link } from 'react-router-dom';
import CardCarta from '../components/CardCarta';
import yugiohLogo from '../assets/Logo.JPG';
import yugiMagoNegro from '../assets/yugimagonegro.JPG';
import kazukiTakahashi from '../assets/Kazuki.JPG';
import styles from './Inicio.module.css';

function Inicio() {
  return (
    <section className={styles.container}>
      <div className={styles.topo}>
        <span className={styles.tag}>Deck Principal • Yu-Gi-Oh!</span>
        <h1 className={styles.titulo}>Deck do Mago Negro</h1>
        <p className={styles.descricao}>
          Deck principal centrado no Mago Negro e na parceria com Yami Yugi.
        </p>
        <Link to="/cartas" className={styles.botao}>
          Ver Cartas
        </Link>
      </div>

      <div className={styles.grid}>
        <CardCarta
          nome="Yu-Gi-Oh!"
          categoria="Franquia"
          descricao="Franquia clássica onde o deck do Mago Negro ganhou destaque nos duelos."
          imagem={yugiohLogo}
        />

        <CardCarta
          nome="Yami Yugi & Mago Negro"
          categoria="Duelista & Monstro Ás"
          descricao="Dupla marcante dos duelos, combinando estratégia e magias do Mago Negro."
          imagem={yugiMagoNegro}
        />

        <CardCarta
          nome="Kazuki Takahashi"
          categoria="Autor / Criador"
          descricao="Criador de Yu-Gi-Oh!, responsável pela história e pelo design das cartas clássicas."
          imagem={kazukiTakahashi}
        />
      </div>
    </section>
  );
}

export default Inicio;