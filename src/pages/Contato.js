import styles from './Contato.module.css';

function Contato() {
  return (
    <section className={styles.container}>
      <h1 className={styles.titulo}>Contato</h1>
      <p className={styles.texto}>
        Acesse meu GitHub
      </p>
      <a
        href="https://github.com/athosarnourleal"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.botao}
      >
        Ir para o GitHub
      </a>
    </section>
  );
}

export default Contato;