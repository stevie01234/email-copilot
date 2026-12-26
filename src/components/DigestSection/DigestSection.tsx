import {DigestSection as DigestSectionType} from "@/types/email";
import styles from "./DigestSection.module.css";
import {EmailCard} from "@/components/EmailCard/EmailCard";


interface Props {
    section: DigestSectionType;
}

export const DigestSection = ({ section }: Props) => {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>
                    {section.title}{" "}
                    <span style={{ color: "var(--muted)", fontWeight: 500 }}>
                        ({section.emails.length})
                    </span>
                </h2>
                {section.description && (
                    <p className={styles.description}>{section.description}</p>
                )}
            </div>

            <div className={styles.list}>
                {section.emails.map((email) => (
                    <EmailCard key={email.id} email={email} />
                ))}
            </div>
        </section>
    );
}