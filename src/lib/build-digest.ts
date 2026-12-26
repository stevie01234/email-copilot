import { ClassifiedEmail, Digest, DigestSection } from "@/types/email";

export const buildDigest = (emails: ClassifiedEmail[]): Digest => {
    const needsAttention = emails.filter(
        (e) => e.priority === "high" || e.confidence === "low"
    );
    const worthReading = emails.filter(
        (e) => e.priority === "medium" && e.confidence === "low"
    );
    const lowPriority = emails.filter(
        (e) => e.priority === "low" && e.confidence !== "low"
    );

    const sections: DigestSection[] = [
        {
            id: "needs-attention",
            title: "Needs Attention",
            description: "High priority or low confidence items",
            emails: needsAttention,
        },
        {
            id: "worth-reading",
            title: "Worth Reading",
            description: "Medium priority message",
            emails: worthReading,
        },
        {
            id: "low-priority",
            title: "Low Priority",
            description: "Can wait or informational",
            emails: lowPriority,
        },
    ].filter((s) => s.emails.length > 0);

    return {
        // TODO: temporary solution to prerendering
        generatedAt: "2026-12-25T10:00:00.000Z", // new Date().toISOString(),
        sections,
    };
}