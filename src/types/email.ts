export type Priority = "high" | "medium" | "low";
export type Urgency = "today" | "this_week" | "later" | "none";
export type Confidence = "high" | "medium" | "low";
export type EmailCategory = 
    | "job_application"
    | "work_professional"
    | "finance_bills"
    | "travel_bookings"
    | "shopping_orders"
    | "calendar_events"
    | "newsletters_digests"
    | "social_media"
    | "promotions_marketing"
    | "account_security"
    | "spam_suspicious"
    | "other";

export interface Email {
    id: string;
    threadId?: string;
    from: {
        name: string;
        email: string;
    };
    to: string;
    subject: string;
    snippet: string;
    body: string;
    date: string;
    isUnread: boolean;
    labels?: string[];
    category: EmailCategory;
}

export interface ClassifiedEmail extends Email {
    summary: string;
    priority: Priority;
    urgency: Urgency;
    actionNeeded: string | null;
    deadline: string | null;
    reason: string;
    evidence: string[];
    confidence: Confidence;
}

export interface DigestSection {
    id: string;
    title: string;
    description?: string;
    emails: ClassifiedEmail[];
}

export interface Digest {
    generatedAt: string;
    sections: DigestSection[];
}