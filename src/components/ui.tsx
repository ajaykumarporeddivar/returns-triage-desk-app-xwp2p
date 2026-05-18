'use client';

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import React, { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, X, Loader2, Sparkles, AlertTriangle, Info, CheckCircle, CircleDot, FileText, LayoutDashboard, BarChart3, PlusCircle } from 'lucide-react';
import type { SortDir } from '@/lib/types'; // Assuming types.ts defines SortDir

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  href?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  className,
  href,
  ...props
}: ButtonProps): JSX.Element {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-5 py-2.5 text-lg',
  };
  const variantClasses = {
    primary: 'bg-zinc-900 text-white hover:bg-zinc-700 focus:ring-zinc-900',
    secondary: 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200 focus:ring-zinc-800 border border-zinc-200',
    outline: 'border border-zinc-300 text-zinc-800 hover:bg-zinc-50 focus:ring-zinc-800',
    ghost: 'text-zinc-800 hover:bg-zinc-100 focus:ring-zinc-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
  };

  const content = (
    <>
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </>
  );

  const Component = href ? Link : 'button';
  const commonProps = {
    className: cn(baseClasses, sizeClasses[size], variantClasses[variant], className),
    disabled: disabled || loading,
    onClick,
    ...props,
  };

  if (href) {
    return (
      <Component href={href} {...commonProps}>
        {content}
      </Component>
    );
  }

  return (
    <button type="button" {...commonProps}>
      {content}
    </button>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }): JSX.Element {
  return (
    <div className={cn('bg-white border border-zinc-200 rounded-xl shadow-sm', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }): JSX.Element {
  return (
    <div className={cn('p-6 pb-4', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children }: { className?: string; children: React.ReactNode }): JSX.Element {
  return (
    <h3 className={cn('font-bold text-lg text-zinc-900 tracking-tight', className)}>
      {children}
    </h3>
  );
}

export function CardContent({ className, children }: { className?: string; children: React.ReactNode }): JSX.Element {
  return (
    <div className={cn('p-6 pt-0', className)}>
      {children}
    </div>
  );
}

export function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple' }): JSX.Element {
  const baseClasses = 'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium';
  const variantClasses = {
    default: 'bg-zinc-100 text-zinc-800',
    success: 'bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-200',
    warning: 'bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-200',
    error: 'bg-red-50 text-red-600 ring-1 ring-inset ring-red-200',
    info: 'bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-200',
    purple: 'bg-purple-50 text-purple-600 ring-1 ring-inset ring-purple-200',
  };

  return (
    <span className={cn(baseClasses, variantClasses[variant])}>
      {children}
    </span>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function Input({ label, placeholder, value, onChange, error, type = 'text', icon, disabled, className, ...props }: InputProps): JSX.Element {
  return (
    <div className={cn('space-y-1', className)}>
      {label && (
        <label htmlFor={props.id || label} className="block text-sm font-medium text-zinc-700">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            {icon}
          </div>
        )}
        <input
          type={type}
          id={props.id || label}
          className={cn(
            'block w-full rounded-md border-zinc-300 shadow-sm focus:border-zinc-500 focus:ring-zinc-500 sm:text-sm',
            icon ? 'pl-10' : 'pl-3',
            error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : '',
            disabled ? 'bg-zinc-50 text-zinc-500' : ''
          )}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

export function Spinner({ className }: { className?: string }): JSX.Element {
  return (
    <Loader2 className={cn('h-5 w-5 animate-spin text-zinc-500', className)} />
  );
}

export function Avatar({ name, size = 'md', className }: { name: string; size?: 'xs' | 'sm' | 'md' | 'lg'; className?: string }): JSX.Element {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-indigo-500'
  ];
  const colorIndex = initials.charCodeAt(0) % colors.length;
  const bgColor = colors[colorIndex];

  const sizeClasses = {
    xs: 'h-6 w-6 text-xs',
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
  };

  return (
    <span className={cn('inline-flex items-center justify-center rounded-full font-semibold text-white', bgColor, sizeClasses[size], className)}>
      {initials}
    </span>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  sparkline?: number[];
}

export function StatCard({ title, value, change, changeType = 'neutral', icon, sparkline }: StatCardProps): JSX.Element {
  const changeColor = {
    up: 'text-emerald-600',
    down: 'text-red-500',
    neutral: 'text-zinc-500',
  };

  const ChangeIcon = changeType === 'up' ? ArrowUp : changeType === 'down' ? ArrowDown : null;

  const renderSparkline = (data: number[]) => {
    if (data.length < 2) return null;

    const width = 80;
    const height = 20;
    const minVal = Math.min(...data);
    const maxVal = Math.max(...data);

    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = maxVal === minVal ? height / 2 : height - ((val - minVal) / (maxVal - minVal)) * height;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="ml-auto">
        <polyline
          fill="none"
          stroke="#a1a1aa" // Tailwind zinc-400
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-500">{title}</p>
        {icon && <div className="text-zinc-400">{icon}</div>}
      </div>
      <div className="mt-1 flex items-end justify-between">
        <p className="text-3xl font-bold text-zinc-900 tracking-tight">{value}</p>
        {change && (
          <div className={cn('ml-2 flex items-center text-sm', changeColor[changeType])}>
            {ChangeIcon && <ChangeIcon className="mr-1 h-4 w-4" />}
            {change}
          </div>
        )}
      </div>
      {sparkline && sparkline.length > 1 && (
        <div className="mt-4">
          {renderSparkline(sparkline)}
        </div>
      )}
    </Card>
  );
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Modal({ open, onClose, title, children, size = 'md' }: ModalProps): JSX.Element | null {
  const modalRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  const handleEscape = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [open, handleEscape]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        ref={modalRef}
        className={cn('bg-white rounded-2xl shadow-xl animate-slideup w-full', sizeClasses[size])}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <h3 id="modal-title" className="font-bold text-lg text-zinc-900 tracking-tight">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close modal">
            <X className="h-5 w-5 text-zinc-500" />
          </Button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode; // Can be a Button component
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white rounded-xl border border-zinc-200 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-bold text-zinc-900 tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-zinc-600">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  initialSortKey?: keyof T | string;
  initialSortDir?: SortDir;
}

export function Table<T extends { id: string | number }>({ columns, data, onRowClick, initialSortKey, initialSortDir = 'asc' }: TableProps<T>): JSX.Element {
  const [sortKey, setSortKey] = useState<keyof T | string>(initialSortKey || '');
  const [sortDir, setSortDir] = useState<SortDir>(initialSortDir);

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;

    const aValue = (a as any)[sortKey];
    const bValue = (b as any)[sortKey];

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDir === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    }
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDir === 'asc' ? aValue - bValue : bValue - aValue;
    }
    // Fallback for other types or nulls
    if (aValue === null || aValue === undefined) return sortDir === 'asc' ? -1 : 1;
    if (bValue === null || bValue === undefined) return sortDir === 'asc' ? 1 : -1;
    
    return 0;
  });

  const handleSort = (key: keyof T | string) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 shadow-sm">
      <table className="min-w-full divide-y divide-zinc-200">
        <thead className="bg-zinc-50">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                scope="col"
                className={cn(
                  'px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider',
                  column.sortable && 'cursor-pointer hover:bg-zinc-100'
                )}
                onClick={column.sortable ? () => handleSort(column.key) : undefined}
              >
                <div className="flex items-center">
                  {column.label}
                  {column.sortable && sortKey === column.key && (
                    sortDir === 'asc' ? <ArrowUp className="ml-1 h-3 w-3" /> : <ArrowDown className="ml-1 h-3 w-3" />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 bg-white">
          {sortedData.map((row, rowIndex) => (
            <tr
              key={row.id}
              className={cn(
                'group',
                onRowClick && 'cursor-pointer hover:bg-zinc-50'
              )}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column, colIndex) => (
                <td
                  key={String(column.key)}
                  className="whitespace-nowrap px-6 py-4 text-sm text-zinc-600"
                >
                  {column.render ? column.render(row) : (row as any)[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}