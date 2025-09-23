export type UserType = 'donor' | 'organization';

export interface BaseUser {
  id: string;
  email: string;
  name: string;
  userType: UserType;
  createdAt: string;
  updatedAt: string;
}

export interface DonorUser extends BaseUser {
  userType: 'donor';
  donatedAmount?: number;
  donationsCount?: number;
}

export interface OrganizationUser extends BaseUser {
  userType: 'organization';
  description: string;
  website?: string;
  totalRaised?: number;
  campaignsCount?: number;
}

export type User = DonorUser | OrganizationUser;
