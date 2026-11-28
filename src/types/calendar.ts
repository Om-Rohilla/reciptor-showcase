export interface WarrantyEvent {
  id: string;
  productName: string;
  type: 'expiring' | 'active';
  date: Date;
  productIcon?: string;
  daysUntilExpiry: number;
}

export interface Day {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: WarrantyEvent[];
}

export interface CalendarViewProps {
  events: WarrantyEvent[];
  isLoading?: boolean;
  onDateSelect?: (date: Date) => void;
}

export interface CalendarHeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export interface CalendarGridProps {
  days: Day[];
  events: WarrantyEvent[];
  today: Date;
  onDateSelect?: (date: Date) => void;
}

export interface EventChipProps {
  event: WarrantyEvent;
  isCompact?: boolean;
}

export interface UpcomingEventsProps {
  events: WarrantyEvent[];
}

export interface WarrantyEvent {
  id: string;
  productName: string;
  type: 'expiring' | 'active';
  date: Date;
  productIcon?: string;
  daysUntilExpiry: number;
}

export interface Day {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: WarrantyEvent[];
}

export interface CalendarViewProps {
  events: WarrantyEvent[];
  isLoading?: boolean;
  onDateSelect?: (date: Date) => void;
}

export interface CalendarHeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export interface CalendarGridProps {
  days: Day[];
  events: WarrantyEvent[];
  today: Date;
  onDateSelect?: (date: Date) => void;
}

export interface EventChipProps {
  event: WarrantyEvent;
  isCompact?: boolean;
}

export interface UpcomingEventsProps {
  events: WarrantyEvent[];
} 