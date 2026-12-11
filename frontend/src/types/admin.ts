// Admin related types

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
}

export interface GetRepairRequestListInput {
  skipCount?: number;
  maxResultCount?: number;
  sorting?: string;
}

export interface ApproveRepairRequestDto {
  adminDecisionNote?: string;
}

export interface RejectRepairRequestDto {
  adminDecisionNote: string;
}

// ==================== User Management Types ====================

export interface IdentityUserDto {
  id: string;
  userName: string;
  name?: string;
  surname?: string;
  email: string;
  emailConfirmed: boolean;
  phoneNumber?: string;
  phoneNumberConfirmed: boolean;
  isActive: boolean;
  lockoutEnabled: boolean;
  lockoutEnd?: string;
  roles?: IdentityRoleDto[];
  creationTime?: string;
  lastModificationTime?: string;
}

export interface IdentityUserCreateDto {
  userName: string;
  name?: string;
  surname?: string;
  email: string;
  phoneNumber?: string;
  password: string;
  isActive: boolean;
  lockoutEnabled: boolean;
  roleNames?: string[];
}

export interface IdentityUserUpdateDto {
  userName: string;
  name?: string;
  surname?: string;
  email: string;
  phoneNumber?: string;
  isActive: boolean;
  lockoutEnabled: boolean;
  roleNames?: string[];
}

export interface IdentityUserUpdateRolesDto {
  roleNames: string[];
}

export interface GetIdentityUsersInput {
  filter?: string;
  sorting?: string;
  skipCount?: number;
  maxResultCount?: number;
}

// ==================== Role Management Types ====================

export interface IdentityRoleDto {
  id: string;
  name: string;
  isDefault: boolean;
  isPublic: boolean;
  isStatic?: boolean;
}
