import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brandMark} aria-hidden="true">&lt;/&gt;</div>
        <div>
          <p className={styles.eyebrow}>CS-301L · REACT LAB 11</p>
          <h1 className={styles.title}>Developer Profiles</h1>
          <p className={styles.subtitle}>Meet the people building thoughtful digital experiences.</p>
        </div>
        <span className={styles.pill}>React directory</span>
      </div>
    </header>
  );
}

export default Header;