export const instant = false;

import {buildDigest} from "@/lib/build-digest";
import {syntheticEmails} from "@/data/synthetic-emails";
import {DigestSection} from "@/components/DigestSection/DigestSection";
import styles from "./page.module.css";

export default function Home() {
    const digest = buildDigest(syntheticEmails);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Your Digest</h1>
                    <p className={styles.subtitle}>
                        Prioritized summary of recent emails
                    </p>
                </div>
                <div className={styles.meta}>
                    Generated {new Date(digest.generatedAt).toLocaleString()}
                </div>
            </div>

            {digest.sections.length === 0 ? (
                <div className={styles.empty}>No emails to show</div>
            ) : (
                digest.sections.map((section) => (
                    <DigestSection key={section.id} section={section} />
                ))
            )}
        </div>
    );
}