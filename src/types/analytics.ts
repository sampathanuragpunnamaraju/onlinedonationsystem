export interface TimeSeriesData {
  date: string;
  value: number;
  label?: string;
}

export interface AnalyticsBase {
  totalDonations: number;
  totalAmount: number;
  averageDonation: number;
  uniqueDonors: number;
}

export interface CampaignAnalytics extends AnalyticsBase {
  campaignId: string;
  campaignTitle: string;
  goalAmount: number;
  amountRaised: number;
  percentageFunded: number;
  daysRemaining: number;
  donorCount: number;
  averageDonation: number;
  donationTrend: TimeSeriesData[];
  recentDonations: Array<{
    id: string;
    amount: number;
    donorName: string;
    date: string;
    isAnonymous: boolean;
  }>;
  topDonors: Array<{
    donorId: string;
    donorName: string;
    totalDonated: number;
    donationCount: number;
  }>;
  referralSources: Array<{
    source: string;
    count: number;
    amount: number;
  }>;
}

export interface UserAnalytics extends AnalyticsBase {
  userId: string;
  userName: string;
  userEmail: string;
  totalCampaignsDonatedTo: number;
  favoriteCategory: string;
  lastDonationDate: string;
  donationFrequency: string;
  lifetimeValue: number;
  donationTrend: TimeSeriesData[];
  recentDonations: Array<{
    id: string;
    amount: number;
    campaignTitle: string;
    date: string;
  }>;
  topCategories: Array<{
    category: string;
    amount: number;
    count: number;
  }>;
}

export interface OrganizationAnalytics extends AnalyticsBase {
  organizationId: string;
  organizationName: string;
  campaignCount: number;
  totalRaised: number;
  activeCampaigns: number;
  completedCampaigns: number;
  donorCount: number;
  averageDonation: number;
  donationTrend: TimeSeriesData[];
  campaignPerformance: Array<{
    campaignId: string;
    title: string;
    goalAmount: number;
    amountRaised: number;
    percentageFunded: number;
    donorCount: number;
  }>;
  topDonors: Array<{
    donorId: string;
    donorName: string;
    totalDonated: number;
    donationCount: number;
  }>;
}

export interface PlatformAnalytics extends AnalyticsBase {
  totalCampaigns: number;
  activeCampaigns: number;
  completedCampaigns: number;
  totalAmountRaised: number;
  totalOrganizations: number;
  totalDonors: number;
  donationTrend: TimeSeriesData[];
  categoryDistribution: Array<{
    category: string;
    campaignCount: number;
    donationCount: number;
    totalAmount: number;
    percentage: number;
  }>;
  averageDonationAmount: number;
  conversionRate: number;
  recurringDonationsCount: number;
  monthlyRecurringRevenue: number;
}
