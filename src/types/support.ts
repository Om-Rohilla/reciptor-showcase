export interface Issue {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'resolved';
  date: string;
}

export const recentIssues: Issue[] = [
  {
    id: '1',
    title: 'Receipt scanning not working',
    description: "The app is unable to properly scan and process my store receipts. I've tried multiple times but it keeps failing.",
    status: 'open',
    date: '2024-03-15',
  },
]; 