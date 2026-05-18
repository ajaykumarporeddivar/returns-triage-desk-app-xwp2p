'use client';

import { AppSidebar } from '@/components/layout';
import { FileText, LayoutDashboard, BarChart3 } from 'lucide-react';

interface NavItem {
  icon: React.ReactElement;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: <FileText size={16} />, label: 'New Request', href: '/dashboard/intake' },
  { icon: <LayoutDashboard size={16} />, label: 'Triage Desk', href: '/dashboard/triage' },
  { icon: <BarChart3 size={16} />, label: 'ROI Reports', href: '/dashboard/reports' },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AppSidebar items={navItems} projectName="Returns Triage Desk" />
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}