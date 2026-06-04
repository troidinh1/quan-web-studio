export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  businessType: string;
  need: string;
  budget?: string;
  message?: string;
  status: LeadStatus;
  createdAt: string;
};