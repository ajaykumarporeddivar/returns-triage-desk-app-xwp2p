'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Modal,
  Badge,
  Button,
  Input,
  cn,
  Alert,
  Info,
  CheckCircle,
  AlertTriangle,
  X,
  Search,
} from '@/components/ui';
import { useDemoToast } from '@/hooks/useApp';
import type { Return, TriageItemStatus } from '@/lib/types'; // Assuming Return type is defined

interface EntityDetailModalProps {
  item: Return | null;
  open: boolean;
  onClose: () => void;
  title: string;
}

/**
 * Displays full details of a single entity record in a modal.
 * Includes action buttons for demo purposes.
 */
export function EntityDetailModal({
  item,
  open,
  onClose,
  title,
}: EntityDetailModalProps): JSX.Element {
  const { show: showToast } = useDemoToast();

  const getStatusColor = (status: TriageItemStatus | string): string => {
    switch (status) {
      case 'Approved':
      case 'Completed':
        return 'emerald';
      case 'Pending Review':
      case 'Processing':
        return 'amber';
      case 'Rejected':
      case 'Cancelled':
        return 'red';
      default:
        return 'zinc';
    }
  };

  const formatValue = (key: string, value: unknown): React.ReactNode => {
    if (typeof value === 'string') {
      if (key.toLowerCase().includes('date') && !isNaN(new Date(value).getTime())) {
        return new Date(value).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      }
      return value;
    }
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-US').format(value);
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return String(value);
  };

  const handleAction = (action: string): void => {
    showToast(`Action "${action}" simulated for ${item?.orderId || 'item'}`, 'info');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      {item ? (
        <div className="p-4 sm:p-6">
          {item.status && (
            <div className="mb-4 flex justify-end">
              <Badge variant={getStatusColor(item.status)}>{item.status}</Badge>
            </div>
          )}
          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {Object.entries(item)
              .filter(([key]) => key !== 'id' && key !== 'returnId' && key !== 'storeId' && key !== 'customerId')
              .map(([key, value]) => (
                <div key={key} className="flex flex-col">
                  <span className="text-sm font-medium text-zinc-500">
                    {key
                      .replace(/([A-Z])/g, ' $1')
                      .replace(/^./, (str) => str.toUpperCase())}
                  </span>
                  <span className="text-zinc-800 text-base font-semibold">
                    {formatValue(key, value)}
                  </span>
                </div>
              ))}
          </div>

          <div className="mt-8 flex justify-end gap-3 border-t border-zinc-200 pt-6">
            <Button
              variant="secondary"
              onClick={() => handleAction('Archive')}
              className="hover:bg-zinc-200"
            >
              Archive
            </Button>
            <Button
              variant="danger"
              onClick={() => handleAction('Delete')}
              className="hover:bg-red-700"
            >
              Delete
            </Button>
            <Button
              variant="primary"
              onClick={() => handleAction('Approve')}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Approve
            </Button>
          </div>
        </div>
      ) : (
        <Alert variant="info" className="m-4">
          <Info className="h-5 w-5" />
          No item selected to display details.
        </Alert>
      )}
    </Modal>
  );
}

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  confirmLabel?: string;
  variant?: 'danger' | 'info';
}

/**
 * A generic confirmation dialog.
 */
export function ConfirmModal({
  open,
  onClose,
  title,
  message,
  onConfirm,
  confirmLabel = 'Confirm',
  variant = 'info',
}: ConfirmModalProps): JSX.Element {
  const handleConfirm = (): void => {
    onConfirm();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="p-4 sm:p-6">
        <p className="text-zinc-600">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={variant === 'danger' ? 'danger' : 'primary'}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

interface CommandPaletteItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  description?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandPaletteItem[];
}

/**
 * A command palette for searching and navigating, similar to Cmd+K.
 */
export function CommandPalette({ open, onClose, items }: CommandPaletteProps): JSX.Element {
  const [search, setSearch] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setSearch('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50); // Delay focus for modal transition
    }
  }, [open]);

  const filteredItems = items.filter(
    (item) =>
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
  );

  const navigateToItem = useCallback(() => {
    if (filteredItems.length > 0 && activeIndex < filteredItems.length) {
      router.push(filteredItems[activeIndex].href);
      onClose();
    }
  }, [activeIndex, filteredItems, onClose, router]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
          break;
        case 'ArrowDown':
          event.preventDefault();
          setActiveIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
          break;
        case 'Enter':
          event.preventDefault();
          navigateToItem();
          break;
        case 'Escape':
          event.preventDefault();
          onClose();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, filteredItems, activeIndex, navigateToItem, onClose]);

  return (
    <Modal open={open} onClose={onClose} title="Command Palette" showCloseButton={false}>
      <div className="p-2 pt-0 max-h-[80vh] overflow-y-auto">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input
            ref={inputRef}
            placeholder="Search commands or navigate..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0);
            }}
            className="w-full pl-9 pr-3 py-2 rounded-md border border-zinc-300 focus:border-zinc-500 focus:ring-zinc-500 text-base"
          />
        </div>

        {filteredItems.length === 0 && search !== '' ? (
          <p className="text-center text-zinc-500 py-6">No results found.</p>
        ) : (
          <ul className="space-y-1">
            {filteredItems.map((item, index) => (
              <li key={item.href}>
                <button
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:bg-zinc-100 transition-colors',
                    { 'bg-zinc-100': index === activeIndex }
                  )}
                  tabIndex={-1}
                >
                  {item.icon && <span className="flex-shrink-0 text-zinc-500">{item.icon}</span>}
                  <div className="flex-grow">
                    <div className="font-medium">{item.label}</div>
                    {item.description && (
                      <div className="text-sm text-zinc-500">{item.description}</div>
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex justify-end p-4 border-t border-zinc-200">
        <span className="text-sm text-zinc-500">
          <kbd className="inline-flex items-center rounded border border-zinc-200 px-2 font-sans font-medium text-zinc-700">
            Esc
          </kbd>{' '}
          to close
        </span>
      </div>
    </Modal>
  );
}