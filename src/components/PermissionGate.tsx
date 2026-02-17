'use client';

import { ReactNode } from 'react';
import { usePermission } from '../hooks/usePermission';
import { PermissionMap } from '../context/PermissionContext';

interface PermissionGateProps<T extends PermissionMap> {
  permission: keyof T;
  fallback?: ReactNode;
  children: ReactNode;
}

export function PermissionGate<T extends PermissionMap>({
  permission,
  fallback = null,
  children,
}: PermissionGateProps<T>) {
  const { can } = usePermission<T>();

  if (!can(permission)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
