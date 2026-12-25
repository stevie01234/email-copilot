import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <div>
        <h1 className={styles.title}>Your digest</h1>
        <p className={styles.subtitle}>
          Prioritized summary of recent emails
        </p>
      </div>

      <div className={styles.placeholder}>
        Digest UI will appear here in Phase 1
      </div>
    </div>
  );
}