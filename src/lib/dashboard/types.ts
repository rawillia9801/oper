export type DateRangeSelection = {
  label: string;
  from: string | null;
  to: string | null;
};

export type DashboardData = {
  dateRange: DateRangeSelection;
  notices: string[];
  kpis: {
    totalAdoptions: number;
    pendingAdoptions: number;
    newApplications: number;
    totalRevenue: number;
    puppiesAvailable: number;
  };
  charts: {
    adoptionsOverTime: Array<{ date: string; adoptions: number; applications: number }>;
    revenueOverTime: Array<{ period: string; revenue: number }>;
    adoptionsByStage: Array<{ label: string; count: number }>;
    pipeline: Array<{ label: string; count: number; percent?: number }>;
  };
  tables: {
    puppyAvailability: PuppyAvailabilityRow[];
    upcomingPickupDelivery: PickupDeliveryRow[];
    tasks: TaskRow[];
    recentActivity: ActivityRow[];
  };
  summaries: {
    payments: {
      totalRevenue: number;
      depositsReceived: number;
      balanceRemaining: number;
      overdueAmounts: number;
    };
    documents: {
      fullyExecuted: number;
      pendingSignature: number;
      notSent: number;
      expired: number;
    };
    communications: {
      inbound: number;
      outbound: number;
      autoReplies: number;
      optOuts: number;
    };
    sync: {
      zohoCrm: string;
      twilioVoice: string;
      portalSync: string;
      websiteSync: string;
      lastSyncAt: string | null;
    };
  };
};

export type PuppyAvailabilityRow = {
  id: string | null;
  puppy: string | null;
  breed: string | null;
  dob: string | null;
  price: number;
  status: string | null;
};

export type PickupDeliveryRow = {
  adoption: string | null;
  buyer: string | null;
  puppy: string | null;
  dateTime: string | null;
  status: string | null;
  balanceCleared: boolean | null;
};

export type TaskRow = {
  title: string | null;
  dueDate: string | null;
  priority: string | null;
  relatedRecord: string | null;
};

export type ActivityRow = {
  title: string | null;
  description: string | null;
  timestamp: string | null;
};
