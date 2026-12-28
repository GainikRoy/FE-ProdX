export type InquiryType = 'mvp' | 'marketing';

type Question = {
  id: string;
  label: string;
  /** Short name used in the summary the team receives. */
  summaryLabel: string;
} & (
  | { type: 'single'; options: string[] }
  | { type: 'text'; placeholder: string; maxLength: number }
);

/** Kept short on purpose: ask the rest in the first conversation. All optional. */
export const QUESTIONNAIRES: Record<InquiryType, Question[]> = {
  mvp: [],
  marketing: [
    { id: 'link', type: 'text', label: 'Website or Instagram', summaryLabel: 'Link', placeholder: 'yourbrand.com', maxLength: 150 },
    { id: 'goal', type: 'single', label: 'Main goal', summaryLabel: 'Main goal', options: ['Getting first customers', 'Growing sales', 'Lowering acquisition cost', 'More repeat purchases', 'More leads or bookings'] },
  ],
};

export const questionFieldName = (type: InquiryType, id: string) => `q_${type}_${id}`;

/**
 * The inquiry API has no fields for these answers, so they are appended to the
 * description as readable lines. Unanswered questions are left out.
 */
export const buildQuestionnaireSummary = (type: InquiryType, data: FormData): string => {
  const lines = QUESTIONNAIRES[type].flatMap((question) => {
    const answer = String(data.get(questionFieldName(type, question.id)) ?? '').trim();
    return answer ? [`${question.summaryLabel}: ${answer}`] : [];
  });
  return [`Enquiry type: ${type === 'mvp' ? 'MVP / product' : 'Marketing'}`, ...lines].join('\n');
};
