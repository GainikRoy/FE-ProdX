export type InquiryType = 'mvp' | 'marketing';

type Question = {
  /** Column in the inquiries table. */
  id: 'brand_link' | 'main_goal';
  label: string;
} & (
  | { type: 'single'; options: string[] }
  | { type: 'text'; placeholder: string; maxLength: number }
);

/** Kept short on purpose: ask the rest in the first conversation. All optional. */
export const QUESTIONNAIRES: Record<InquiryType, Question[]> = {
  mvp: [],
  marketing: [
    { id: 'brand_link', type: 'text', label: 'Website or Instagram', placeholder: 'yourbrand.com', maxLength: 150 },
    { id: 'main_goal', type: 'single', label: 'Main goal', options: ['Getting first customers', 'Growing sales', 'Lowering acquisition cost', 'More repeat purchases', 'More leads or bookings'] },
  ],
};
