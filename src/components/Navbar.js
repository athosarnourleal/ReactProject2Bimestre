import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <span className={styles.logo}>Mago Negro</span>
      <ul className={styles.links}>
        <li><Link to="/" className={styles.link}>Início</Link></li>
        <li><Link to="/cartas" className={styles.link}>Cartas</Link></li>
        <li><Link to="/contato" className={styles.link}>Contato</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;