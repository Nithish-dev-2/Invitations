export interface RSVPData {
  name: string;
  phone?: string;
  attendance: 'attending' | 'regretful';
  guestsCount: number;
  message: string;
  submittedAt: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  iconName: 'rings' | 'sparkles' | 'feast' | 'camera' | 'music' | 'heart';
}

