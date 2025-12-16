export interface Client {
  id: string;
  name: string;
  number: string;
  address: string;
  interested: boolean;
  siteVisit: boolean;
  deal: boolean;
  advancePayment: 'Done' | 'Pending';
  stage1: 'Done' | 'Pending';
  stage2: 'Done' | 'Pending';
  stage3: 'Done' | 'Pending';
  stage4: 'Done' | 'Pending';
  stage5: 'Done' | 'Pending';
  finalPayment: 'Done' | 'Pending';
  followUpDate: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type StageKey = 'stage1' | 'stage2' | 'stage3' | 'stage4' | 'stage5';