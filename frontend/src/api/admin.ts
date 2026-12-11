import http from './http';
import axios from 'axios';
import { RepairRequest } from '../types/repair';
import {
  PagedResult,
  GetRepairRequestListInput,
  ApproveRepairRequestDto,
  RejectRepairRequestDto,
  IdentityUserDto,
  IdentityUserCreateDto,
  IdentityUserUpdateDto,
  IdentityUserUpdateRolesDto,
  GetIdentityUsersInput,
  IdentityRoleDto,
} from '../types/admin';

// ==================== Admin Repair Request APIs ====================

/**
 * Get all repair requests (Admin list)
 */
export const getAdminRepairRequests = async (
  input?: GetRepairRequestListInput
): Promise<PagedResult<RepairRequest>> => {
  try {
    const response = await http.get<PagedResult<RepairRequest>>(
      '/api/app/admin-repair-request',
      {
        params: {
          skipCount: input?.skipCount || 0,
          maxResultCount: input?.maxResultCount || 10,
          sorting: input?.sorting,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to fetch repair requests';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Get pending approvals (Admin approvals list)
 */
export const getAdminApprovals = async (
  input?: GetRepairRequestListInput
): Promise<PagedResult<RepairRequest>> => {
  try {
    const response = await http.get<PagedResult<RepairRequest>>(
      '/api/app/admin-repair-request/approvals',
      {
        params: {
          skipCount: input?.skipCount || 0,
          maxResultCount: input?.maxResultCount || 10,
          sorting: input?.sorting,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to fetch approvals';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Approve a repair request
 */
export const approveRepairRequest = async (
  id: string,
  input: ApproveRepairRequestDto
): Promise<RepairRequest> => {
  try {
    const response = await http.post<RepairRequest>(
      `/api/app/admin-repair-request/${id}/approve`,
      input
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to approve repair request';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Reject a repair request
 */
export const rejectRepairRequest = async (
  id: string,
  input: RejectRepairRequestDto
): Promise<RepairRequest> => {
  try {
    const response = await http.post<RepairRequest>(
      `/api/app/admin-repair-request/${id}/reject`,
      input
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to reject repair request';
      throw new Error(message);
    }
    throw error;
  }
};

// ==================== User Management APIs ====================

/**
 * Get users list
 */
export const getUsers = async (
  input?: GetIdentityUsersInput
): Promise<PagedResult<IdentityUserDto>> => {
  try {
    const response = await http.get<any>(
      '/api/identity/users',
      {
        params: {
          filter: input?.filter,
          sorting: input?.sorting,
          skipCount: input?.skipCount || 0,
          maxResultCount: input?.maxResultCount || 10,
        },
      }
    );
    const data = response.data;

    // Ensure items array exists and normalize roles field for each user
    if (data && data.items && Array.isArray(data.items)) {
      data.items = data.items.map((user: any) => {
        // Normalize roles field - ensure it's always an array or undefined
        if (user.roles !== undefined && user.roles !== null) {
          if (Array.isArray(user.roles)) {
            // Already an array, keep it
            return user;
          } else {
            // Not an array, set to undefined
            user.roles = undefined;
          }
        }
        return user;
      });
    }

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to fetch users';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Get user by id
 */
export const getUserById = async (id: string): Promise<IdentityUserDto> => {
  try {
    const response = await http.get<IdentityUserDto>(
      `/api/identity/users/${id}`
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to fetch user';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Create a new user
 */
export const createUser = async (
  input: IdentityUserCreateDto
): Promise<IdentityUserDto> => {
  try {
    const response = await http.post<IdentityUserDto>(
      '/api/identity/users',
      input
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to create user';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Update user
 */
export const updateUser = async (
  id: string,
  input: IdentityUserUpdateDto
): Promise<IdentityUserDto> => {
  try {
    const response = await http.put<IdentityUserDto>(
      `/api/identity/users/${id}`,
      input
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to update user';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Delete user
 */
export const deleteUser = async (id: string): Promise<void> => {
  try {
    await http.delete(`/api/identity/users/${id}`);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to delete user';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Get user roles
 */
export const getUserRoles = async (id: string): Promise<IdentityRoleDto[]> => {
  try {
    const response = await http.get<any>(
      `/api/identity/users/${id}/roles`
    );
    const data = response.data;

    // Handle different response formats from ABP framework
    // ABP may return either an array directly or a wrapped object
    if (Array.isArray(data)) {
      return data;
    }
    // If it's a wrapped object, try common property names
    if (data && Array.isArray(data.items)) {
      return data.items;
    }
    if (data && Array.isArray(data.result)) {
      return data.result;
    }
    // If still not an array, return empty array and log warning
    console.warn('Unexpected response format from getUserRoles:', data);
    return [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to fetch user roles';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Update user roles
 */
export const updateUserRoles = async (
  id: string,
  input: IdentityUserUpdateRolesDto
): Promise<void> => {
  try {
    await http.put(`/api/identity/users/${id}/roles`, input);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to update user roles';
      throw new Error(message);
    }
    throw error;
  }
};

/**
 * Get assignable roles
 */
export const getAssignableRoles = async (): Promise<IdentityRoleDto[]> => {
  try {
    const response = await http.get<any>(
      '/api/identity/users/assignable-roles'
    );
    const data = response.data;

    // Handle different response formats from ABP framework
    // ABP may return either an array directly or a wrapped object
    if (Array.isArray(data)) {
      return data;
    }
    // If it's a wrapped object, try common property names
    if (data && Array.isArray(data.items)) {
      return data.items;
    }
    if (data && Array.isArray(data.result)) {
      return data.result;
    }
    // If still not an array, return empty array and log warning
    console.warn('Unexpected response format from getAssignableRoles:', data);
    return [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Failed to fetch assignable roles';
      throw new Error(message);
    }
    throw error;
  }
};
