'use client';

import { useState } from 'react';
import { PermissionProvider } from '@/context/PermissionContext';
import { usePermission } from '@/hooks/usePermission';
import { PermissionGate } from '@/components/PermissionGate';

const permissions = {
  'edit:post': ['admin', 'editor'],
  'delete:post': ['admin'],
  'publish:post': ['admin', 'editor'],
  'view:analytics': ['admin'],
  'view:dashboard': ['admin', 'editor', 'viewer'],
  'create:post': ['admin', 'editor'],
} satisfies Record<string, string[]>;

type AppPermissions = typeof permissions;

function BlogPostCard() {
  const { can } = usePermission<AppPermissions>();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      <h2 className="text-2xl font-bold mb-2">Getting Started with Next.js</h2>
      <p className="text-gray-600 mb-4">
        Learn how to build modern web applications with Next.js 14 and the App Router.
      </p>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <span>Published: Jan 15, 2024</span>
        <span>•</span>
        <span>Author: John Doe</span>
      </div>

      <div className="flex gap-2">
        <PermissionGate<AppPermissions> permission="edit:post">
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Edit
          </button>
        </PermissionGate>

        <PermissionGate<AppPermissions> permission="delete:post">
          <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
            Delete
          </button>
        </PermissionGate>

        {can('publish:post') && (
          <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            Publish
          </button>
        )}

        <PermissionGate<AppPermissions>
          permission="view:analytics"
          fallback={
            <span className="px-4 py-2 text-gray-400 italic">
              Analytics (Admin only)
            </span>
          }
        >
          <button className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600">
            View Analytics
          </button>
        </PermissionGate>
      </div>
    </div>
  );
}

function DemoContent() {
  const { can } = usePermission<AppPermissions>();

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Blog Post Management</h1>
        <p className="text-gray-600">
          Role-based UI rendering demo - switch roles to see different permissions
        </p>
      </div>

      <PermissionGate<AppPermissions> permission="create:post">
        <button className="mb-6 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold">
          + Create New Post
        </button>
      </PermissionGate>

      <BlogPostCard />

      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Your Permissions:</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className={can('edit:post') ? 'text-green-600' : 'text-gray-400'}>
            {can('edit:post') ? '✓' : '✗'} Edit posts
          </div>
          <div className={can('delete:post') ? 'text-green-600' : 'text-gray-400'}>
            {can('delete:post') ? '✓' : '✗'} Delete posts
          </div>
          <div className={can('publish:post') ? 'text-green-600' : 'text-gray-400'}>
            {can('publish:post') ? '✓' : '✗'} Publish posts
          </div>
          <div className={can('view:analytics') ? 'text-green-600' : 'text-gray-400'}>
            {can('view:analytics') ? '✓' : '✗'} View analytics
          </div>
          <div className={can('create:post') ? 'text-green-600' : 'text-gray-400'}>
            {can('create:post') ? '✓' : '✗'} Create posts
          </div>
          <div className={can('view:dashboard') ? 'text-green-600' : 'text-gray-400'}>
            {can('view:dashboard') ? '✓' : '✗'} View dashboard
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DemoPage() {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'editor' | 'viewer'>('viewer');

  const roleMap: Record<typeof selectedRole, string[]> = {
    admin: ['admin'],
    editor: ['editor'],
    viewer: ['viewer'],
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Role Switcher</h2>
            <div className="flex gap-2">
              {(['admin', 'editor', 'viewer'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`px-4 py-2 rounded font-medium transition-colors ${
                    selectedRole === role
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <PermissionProvider roles={roleMap[selectedRole]} permissions={permissions}>
        <DemoContent />
      </PermissionProvider>
    </div>
  );
}
