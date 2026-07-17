export type ActivityType = "call" | "voicemail" | "email" | "meeting";

export type Activity = {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  timestamp: string;
};

export type CallAccount = {
  id: string;
  company: string;
  contact: string;
  role: string;
  status: string;
  phone: string;
  email: string;
  lastContacted: string;
  followUpDue: boolean;
  notes: string;
  nextFollowUp: string;
  activities: Activity[];
};
