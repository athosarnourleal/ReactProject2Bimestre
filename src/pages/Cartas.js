import CardCarta from '../components/CardCarta';
import darkMagicianImg from '../assets/IMG_9785.JPG';
import pequenaMagaNegraImg from '../assets/pequena-maga-negra.JPG';
import theDarkMagiciansImg from '../assets/the-dark-magicians.JPG';
import redEyesDarkDragoonImg from '../assets/red-eyes-dark-dragoon.JPG';
import circuloMagicoNegroImg from '../assets/Circulo-magico-negro.JPG';
import almaEternaImg from '../assets/alma-eterna.JPG';
import styles from './Cartas.module.css';

function Cartas() {
  return (
    <section className={styles.container}>
      <h1 className={styles.titulo}>Cartas do Deck • Mago Negro</h1>

      <div className={styles.grid}>
        <CardCarta
          nome="Dark Magician (Mago Negro)"
          categoria="Monstro Normal • ATK 2500 / DEF 2100"
          descricao="O mago definitivo em termos de ataque e defesa."
          imagem={darkMagicianImg}
        />

        <CardCarta
          nome="Pequena Maga Negra"
          categoria="Monstro de Efeito • ATK 2000 / DEF 1700"
          descricao="Ganha 300 de ATK para cada Mago Negro ou Mago do Caos das Trevas no Cemitério."
          imagem={pequenaMagaNegraImg}
        />

        <CardCarta
          nome="The Dark Magicians"
          categoria="Fusão / Efeito • ATK 2800 / DEF 2300"
          descricao="Compra cards quando Magias/Armadilhas são ativadas e pode invocar especialmente Mago Negro e Maga Negra."
          imagem={theDarkMagiciansImg}
        />

        <CardCarta
          nome="Red-Eyes Dark Dragoon"
          categoria="Fusão / Efeito • ATK 3000 / DEF 2500"
          descricao="Não pode ser destruído nem escolhido como alvo por efeitos, destrói monstros do oponente e nega ativações."
          imagem={redEyesDarkDragoonImg}
        />

        <CardCarta
          nome="Círculo Mágico Negro"
          categoria="Card de Magia Contínua"
          descricao="Busca cards que mencionam Mago Negro no topo do Deck e bane um card do oponente ao invocar o Mago Negro."
          imagem={circuloMagicoNegroImg}
        />

        <CardCarta
          nome="Alma Eterna"
          categoria="Card de Armadilha Contínua"
          descricao="Protege os Magos Negros dos efeitos de cards do oponente e permite invocá-los especialmente."
          imagem={almaEternaImg}
        />
      </div>
    </section>
  );
}

export default Cartas;