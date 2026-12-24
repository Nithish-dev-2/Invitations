export interface RSVPData {
  name: string;
  email?: string;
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
  iconName: 'church' | 'rings' | 'cross' | 'camera' | 'music' | 'wine';
}

