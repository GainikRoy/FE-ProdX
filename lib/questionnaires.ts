export type InquiryType = 'mvp' | 'marketing';

export type Question = {
  id: string;
  label: string;
  /** Short name used in the summary the team receives. */
  summaryLabel: string;
} & (
  | { type: 'single' | 'multi'; options: string[] }
  | { type: 'text'; placeholder: string; maxLength: number }
);

const START_OPTIONS = ['As soon as possible', 'In 1–3 months', 'In 3–6 months', 'Just exploring'];

/** Every question is optional, so the form stays quick to send. */
export const QUESTIONNAIRES: Record<InquiryType, Question[]> = {
  mvp: [
    { id: 'platforms', type: 'multi', label: 'Where should the product work?', summaryLabel: 'Platforms', options: ['Web', 'iOS', 'Android', 'Not sure yet'] },
    { id: 'existing', type: 'multi', label: 'What do you have so far?', summaryLabel: 'Has so far', options: ['Just the idea', 'Research or a brief', 'Designs or prototype', 'Working code', 'Active users'] },
    { id: 'team', type: 'single', label: 'Who handles technology today?', summaryLabel: 'Tech team', options: ['Nobody yet', 'Technical co-founder', 'In-house developers', 'Freelancers or an agency'] },
    { id: 'start', type: 'single', label: 'When would you like to start?', summaryLabel: 'Start', options: START_OPTIONS },
    { id: 'budget', type: 'single', label: 'What budget do you have in mind?', summaryLabel: 'Budget', options: ['Under ₹5 lakh', '₹5–15 lakh', '₹15–40 lakh', 'Over ₹40 lakh', 'Not sure yet'] },
  ],
  marketing: [
    { id: 'link', type: 'text', label: 'Website, store, or Instagram link', summaryLabel: 'Link', placeholder: 'e.g. yourbrand.com', maxLength: 150 },
    { id: 'goal', type: 'single', label: 'What matters most right now?', summaryLabel: 'Main goal', options: ['Getting first customers', 'Growing sales', 'Lowering acquisition cost', 'More repeat purchases', 'More leads or bookings'] },
    { id: 'channels', type: 'multi', label: 'Which channels do you use today?', summaryLabel: 'Current channels', options: ['Meta ads', 'Google ads', 'SEO or content', 'Email or WhatsApp', 'Creators', 'Marketplaces', 'None yet'] },
    { id: 'revenue', type: 'single', label: 'What is your monthly revenue?', summaryLabel: 'Monthly revenue', options: ['Pre-revenue', 'Under ₹5 lakh', '₹5–25 lakh', '₹25 lakh–₹1 crore', 'Over ₹1 crore', 'Prefer not to say'] },
    { id: 'budget', type: 'single', label: 'What is your monthly marketing budget?', summaryLabel: 'Monthly marketing budget', options: ['Under ₹50,000', '₹50,000–₹2 lakh', '₹2–5 lakh', 'Over ₹5 lakh', 'Not sure yet'] },
    { id: 'start', type: 'single', label: 'When would you like to start?', summaryLabel: 'Start', options: START_OPTIONS },
  ],
};

export const questionFieldName = (type: InquiryType, id: string) => `q_${type}_${id}`;

/**
 * The inquiry API has no fields for these answers, so they are appended to the
 * description as readable lines. Unanswered questions are left out.
 */
export const buildQuestionnaireSummary = (type: InquiryType, data: FormData): string => {
  const lines = QUESTIONNAIRES[type].flatMap((question) => {
    const answers = data
      .getAll(questionFieldName(type, question.id))
      .map((answer) => String(answer).trim())
      .filter(Boolean);
    return answers.length ? [`${question.summaryLabel}: ${answers.join(', ')}`] : [];
  });
  return [`Enquiry type: ${type === 'mvp' ? 'MVP / product' : 'Marketing'}`, ...lines].join('\n');
};
