import { EmailCategory } from "@/types/email";

export const categoryLabels: Record<EmailCategory, string> = {
    job_application: "Job Application & Recruiting",
    work_professional: "Work & Professional",
    finance_bills: "Finance & Bills",
    travel_bookings: "Travel & Bookings",
    shopping_orders: "Shopping & Orders",
    calendar_events: "Calendar & Events",
    newsletters_digests: "Newsletters & Digest",
    social_media: "Social Media",
    promotions_marketing: "Promotions & Marketing",
    account_security: "Account & Security",
    spam_suspicious: "Spam & Suspicious",
    other: "Other / Uncategorized",
};

export const getCategoryLabel = (category: EmailCategory): string => {
    return categoryLabels[category];
}