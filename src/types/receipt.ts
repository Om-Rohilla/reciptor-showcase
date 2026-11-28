export type Receipt = {
  customer: {
    phone: string;
    email: string;
  };
  store: {
    name: string;
    address: string;
    phone: string;
  };
  items: {
    name: string;
    price: number;
    gst: number;
  }[];
  billInfo: {
    date: Date;
    number: string;
  };
  warranty: {
    period: '6M' | '1Y' | '2Y' | 'custom';
  };
  returnPolicy: string;
}; 