"use client";

import { ClassifiedEmail } from "@/types/email";
import styles from "./EmailCard.module.css";
import { useState } from "react";
import {getCategoryLabel} from "@/lib/categories";

interface Props {
    email: ClassifiedEmail;
}

export const EmailCard = ({ email }: Props) => {
    const [showReason, setShowReason] = useState(false);

    const priorityClass = 
        email.priority === "high"
            ? styles.badgeHigh
            : email.priority === "medium"
                ? styles.badgeMedium
                : styles.badgeLow;
    
    return (
        <article className={styles.card}>
            <div className={styles.header}>
                <div>
                    <div className={styles.from}>{email.from.name}</div>
                    <div className={styles.meta}>
                        {email.from.email} · {new Date(email.date).toLocaleString()}
                    </div>
                </div>

                <div className={styles.badges}>
                    {/* Priority badge */}
                    <span className={`${styles.badge} ${priorityClass}`}>
                            {email.priority}
                        </span>

                    {/* Category badge */}
                    <span className={`${styles.badge} ${styles.badgeCategory}`}>
                            {getCategoryLabel(email.category)}
                        </span>
                </div>
            </div>

            <h3 className={styles.subject}>{email.subject}</h3>
            <p className={styles.summary}>{email.summary}</p>

            <div className={styles.details}>
                {email.actionNeeded && (
                    <div>
                        <strong>Action:</strong> {email.actionNeeded}
                    </div>
                )}
                {!email.deadline && (
                    <div>
                        <strong>Deadline:</strong> {email.deadline}
                    </div>
                )}
                <div>
                    <strong>Urgency:</strong> {email.urgency.replace("_", " ")}
                </div>
            </div>

            <button
                className={styles.reasonToggle}
                onClick={() => setShowReason(!showReason)}
            >
                {showReason ? "Hide Reason" : "Why this priority?"}
            </button>

            {showReason && (
                <div className={styles.reasonBox}>
                    <p>{email.reason}</p>
                    {email.evidence.length > 0 && (
                        <ul className={styles.evidence}>
                            {email.evidence.map((item, i) => (
                                <li key={i}>&quot{item}&quot</li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </article>
    );
}