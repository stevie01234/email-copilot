import { ClassifiedEmail } from "@/types/email";

export const syntheticEmails: ClassifiedEmail[] = [
  {
    id: "msg_001",
    from: { name: "Sarah Chen", email: "sarah.chen@acme.com" },
    to: "you@example.com",
    subject: "Q4 Budget Review – Need your input by Friday",
    snippet: "Hi, can you please review the attached budget numbers...",
    body: `Hi,

Can you please review the attached budget numbers for Q4 and let me know if the marketing allocation looks right? We need final sign-off by Friday EOD so finance can lock the numbers.

Also flag any line items you think we should cut.

Thanks,
Sarah`,
    date: "2026-12-24T09:14:00Z",
    isUnread: true,
    summary: "Sarah needs Q4 budget review and feedback by Friday EOD.",
    priority: "high",
    urgency: "this_week",
    actionNeeded: "Review budget and reply with feedback",
    deadline: "Friday EOD",
    reason: "Explicit deadline and request for action from a colleague.",
    evidence: [
      "Need your input by Friday",
      "final sign-off by Friday EOD",
    ],
    confidence: "high",
    category: "work_professional",
  },
  {
    id: "msg_002",
    from: { name: "GitHub", email: "noreply@github.com" },
    to: "you@example.com",
    subject: "[GitHub] A new deployment failed on main",
    snippet: "Deployment to production failed...",
    body: `A deployment to the production environment failed.

Repository: stevie01234/email-copilot
Commit: a1b2c3d
Error: Build failed – missing environment variable.

View details: https://github.com/...`,
    date: "2026-12-25T07:42:00Z",
    isUnread: true,
    summary: "Production deployment failed due to a missing environment variable.",
    priority: "high",
    urgency: "today",
    actionNeeded: "Investigate and fix the failed deployment",
    deadline: null,
    reason: "Failed production deployment usually requires immediate attention.",
    evidence: ["Deployment to production failed", "Build failed"],
    confidence: "high",
    category: "work_professional",
  },
  {
    id: "msg_003",
    from: { name: "Alex Rivera", email: "alex@startup.io" },
    to: "you@example.com",
    subject: "Quick sync tomorrow?",
    snippet: "Hey, are you free for a 20-min call tomorrow afternoon?",
    body: `Hey,

Are you free for a 20-min call tomorrow afternoon? Wanted to run a couple of product ideas by you.

No rush if you’re slammed.

Alex`,
    date: "2026-12-24T16:30:00Z",
    isUnread: true,
    summary: "Alex wants a short product discussion call tomorrow afternoon.",
    priority: "medium",
    urgency: "today",
    actionNeeded: "Reply with availability",
    deadline: "Tomorrow afternoon",
    reason: "Time-sensitive meeting request but low stakes.",
    evidence: ["free for a 20-min call tomorrow afternoon"],
    confidence: "high",
    category: "work_professional",
  },
  {
    id: "msg_004",
    from: { name: "LinkedIn", email: "messages-noreply@linkedin.com" },
    to: "you@example.com",
    subject: "You appeared in 12 searches this week",
    snippet: "Your profile was found in 12 searches...",
    body: "Your profile showed up in 12 searches this week on LinkedIn...",
    date: "2026-12-23T11:00:00Z",
    isUnread: false,
    summary: "LinkedIn notification about profile views.",
    priority: "low",
    urgency: "none",
    actionNeeded: null,
    deadline: null,
    reason: "Automated notification with no action required.",
    evidence: ["You appeared in 12 searches this week"],
    confidence: "high",
    category: "social_media",
  },
  {
    id: "msg_005",
    from: { name: "Jordan Lee", email: "jordan.lee@client.com" },
    to: "you@example.com",
    subject: "Contract feedback + next steps",
    snippet: "Thanks for sending the draft. A few comments...",
    body: `Thanks for sending the draft.

A few comments from our legal team are in the attached doc. Most are minor, but section 4.2 needs clarification before we can sign.

Can we aim to finalize by next Wednesday?

Best,
Jordan`,
    date: "2026-12-24T14:05:00Z",
    isUnread: true,
    summary: "Client provided contract feedback; section 4.2 needs clarification before signing. Target: next Wednesday.",
    priority: "high",
    urgency: "this_week",
    actionNeeded: "Review legal comments and clarify section 4.2",
    deadline: "Next Wednesday",
    reason: "Client-facing contract with a clear deadline.",
    evidence: [
      "section 4.2 needs clarification before we can sign",
      "aim to finalize by next Wednesday",
    ],
    confidence: "high",
    category: "work_professional",
  },
  {
    id: "msg_006",
    from: { name: "Notion", email: "team@makenotion.com" },
    to: "you@example.com",
    subject: "Your weekly workspace digest",
    snippet: "Here's what happened in your workspace this week...",
    body: "Here's what happened in your workspace this week...",
    date: "2026-12-22T08:00:00Z",
    isUnread: false,
    summary: "Weekly Notion workspace activity summary.",
    priority: "low",
    urgency: "none",
    actionNeeded: null,
    deadline: null,
    reason: "Automated product digest, no action required.",
    evidence: ["Your weekly workspace digest"],
    confidence: "high",
    category: "newsletters_digests",
  },
  {
    id: "msg_007",
    from: { name: "Priya Patel", email: "priya@company.com" },
    to: "you@example.com",
    subject: "Re: Design review notes",
    snippet: "I addressed the feedback from yesterday's review...",
    body: `I addressed the feedback from yesterday's review and pushed the updates.

Can you take another look when you have a moment? No rush — just want to close this out before the holiday break.

Priya`,
    date: "2026-12-24T18:20:00Z",
    isUnread: true,
    summary: "Priya updated designs based on feedback and requests a follow-up review.",
    priority: "medium",
    urgency: "this_week",
    actionNeeded: "Review updated designs",
    deadline: null,
    reason: "Follow-up on previous work, not urgent but actionable.",
    evidence: ["take another look when you have a moment", "No rush"],
    confidence: "medium",
    category: "work_professional",
  },
  {
    id: "msg_008",
    from: { name: "AWS", email: "no-reply-aws@amazon.com" },
    to: "you@example.com",
    subject: "Your AWS invoice is available",
    snippet: "Your invoice for December is ready...",
    body: "Your AWS invoice for the current billing period is now available...",
    date: "2026-12-23T03:15:00Z",
    isUnread: false,
    summary: "Monthly AWS invoice notification.",
    priority: "low",
    urgency: "later",
    actionNeeded: "Review invoice if needed",
    deadline: null,
    reason: "Routine billing notification.",
    evidence: ["Your AWS invoice is available"],
    confidence: "high",
    category: "finance_bills",
  },
];