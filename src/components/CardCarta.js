import styles from './CardCarta.module.css';

function CardCarta({ nome, categoria, descricao, imagem }) {
  return (
    <div className={styles.card}>
      {imagem && <img src={imagem} alt={nome} className={styles.imagem} />}
      <h3 className={styles.titulo}>{nome}</h3>
      <span className={styles.categoria}>{categoria}</span>
      <p className={styles.descricao}>{descricao}</p>
    </div>
  );
}

export default CardCarta;