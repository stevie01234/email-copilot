import Link from "next/link";
import styles from "./Header.module.css";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

export const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Inbox Briefing
                    <span className={styles.badge}>Demo</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>
                        Digest
                    </Link>
                    <Link href="/preferences" className={styles.navLink}>
                        Preferences
                    </Link>

                    <div className={styles.actions}>
                        <ThemeToggle />
                    </div>
                </nav>
            </div>
        </header>
    );
}