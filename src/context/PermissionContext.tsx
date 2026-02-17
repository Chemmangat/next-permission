'use client';

import { createContext, ReactNode } from 'react';

export type PermissionMap = Record<string, string[]>;

export interface PermissionContextValue<T extends PermissionMap> {
  roles: string[];
  permissions: T;
}

export const PermissionContext = createContext<PermissionContextValue<PermissionMap> | null>(null);

interface PermissionProviderProps<T extends PermissionMap> {
  roles: string[];
  permissions: T;
  children: ReactNode;
}

export function PermissionProvider<T extends PermissionMap>({
  roles,
  permissions,
  children,
}: PermissionProviderProps<T>) {
  return (
    <PermissionContext.Provider value={{ roles, permissions }}>
      {children}
    </PermissionContext.Provider>
  );
}
