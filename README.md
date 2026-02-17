# next-permissions

Lightweight role-based UI rendering for Next.js with full TypeScript support.
Hide or show UI elements based on user roles with type-safe permission checks.

## Installation

```bash
npm install next-permissions
```

## Usage

### 1. Define Your Permissions

Create a permission map that defines which roles can perform which actions:

```typescript
const permissions = {
  'edit:post': ['admin', 'editor'],
  'delete:post': ['admin'],
  'view:dashboard': ['admin', 'editor', 'viewer'],
} satisfies Record<string, string[]>;

type AppPermissions = typeof permissions;
```

### 2. Wrap Your App with PermissionProvider

```tsx
import { PermissionProvider } from 'next-permissions';

export default function App() {
  const userRoles = ['editor']; // Get from your auth system

  return (
    <PermissionProvider roles={userRoles} permissions={permissions}>
      <YourApp />
    </PermissionProvider>
  );
}
```

### 3. Use the Hook

```tsx
'use client';

import { usePermission } from 'next-permissions';

function MyComponent() {
  const { can } = usePermission<AppPermissions>();

  return (
    <div>
      {can('edit:post') && (
        <button>Edit Post</button>
      )}
    </div>
  );
}
```

### 4. Use the Component

```tsx
import { PermissionGate } from 'next-permissions';

function MyComponent() {
  return (
    <PermissionGate<AppPermissions>
      permission="delete:post"
      fallback={<p>You don't have permission to delete</p>}
    >
      <button>Delete Post</button>
    </PermissionGate>
  );
}
```

## API

### `PermissionProvider`

Wraps your app and provides permission context.

**Props:**
- `roles: string[]` - Array of user roles
- `permissions: PermissionMap` - Object mapping permissions to required roles
- `children: ReactNode` - Your app components

### `usePermission()`

Hook that returns permission checking function.

**Returns:**
- `can(permission: Permission): boolean` - Check if user has permission

### `<PermissionGate>`

Component that conditionally renders children based on permissions.

**Props:**
- `permission: Permission` - The permission to check
- `fallback?: ReactNode` - Optional fallback content when permission denied
- `children: ReactNode` - Content to render when permission granted

## TypeScript

The package provides full type safety:

```typescript
const permissions = {
  'edit:post': ['admin', 'editor'],
  'delete:post': ['admin'],
} satisfies Record<string, string[]>;

type AppPermissions = typeof permissions;

// TypeScript will autocomplete and validate permission strings
can('edit:post') // ✓ Valid
can('invalid')   // ✗ Type error
```

## Demo

Run the demo to see it in action:

```bash
npm run dev
```

Visit `http://localhost:3000/demo` to see a blog post management interface with role switching.

## Edge Cases

- Empty roles array → all permissions return `false`
- Undefined roles → all permissions return `false`
- Unknown permission → returns `false`
- Missing PermissionProvider → throws error with helpful message

## License

MIT
