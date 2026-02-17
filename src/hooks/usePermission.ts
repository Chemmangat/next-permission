'use client';

import { useContext } from 'react';
import { PermissionContext, PermissionMap } from '../context/PermissionContext';

export function usePermission<T extends PermissionMap>() {
  const context = useContext(PermissionContext);

  if (!context) {
    throw new Error('usePermission must be used within a PermissionProvider');
  }

  const { roles, permissions } = context as { roles: string[]; permissions: T };

  const can = (permission: keyof T): boolean => {
    if (!roles || roles.length === 0) {
      return false;
    }

    const requiredRoles = permissions[permission];

    if (!requiredRoles || !Array.isArray(requiredRoles)) {
      return false;
    }

    return roles.some(role => requiredRoles.includes(role));
  };

  return { can };
}
