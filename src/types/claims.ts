export interface Message {
  id: string;
  content: string;
  type: 'user' | 'ai';
  timestamp: Date;
}

export interface Claim {
  id: string;
  productName: string;
  description: string;
  dateSubmitted: Date;
  status: 'pending' | 'in_progress' | 'approved' | 'rejected';
  documents?: string[];
  updates?: {
    date: Date;
    message: string;
  }[];
}

export interface AIChat {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isTyping: boolean;
}

export interface QuickActions {
  onFileNew: () => void;
  onCheckStatus: () => void;
  onUpload: () => void;
  onContact: () => void;
}

export interface RecentClaims {
  claims: Claim[];
  onClaimClick: (claimId: string) => void;
}

export interface ClaimAssistantStyles {
  chatContainer: string;
  aiStatus: {
    container: string;
    dot: string;
    text: string;
  };
  messageInput: {
    container: string;
    input: string;
    button: string;
  };
  actionButton: {
    base: string;
    primary: string;
    secondary: string;
  };
  claimItem: {
    container: string;
    title: string;
    description: string;
    status: {
      inProgress: string;
      approved: string;
    };
  };
} 