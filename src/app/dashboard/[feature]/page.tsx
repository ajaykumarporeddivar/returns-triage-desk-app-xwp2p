'use client'
import { useParams } from 'next/navigation'
import { useState, useMemo } from 'react'
import { v4 as uuidv4 } from 'uuid'; // For generating unique IDs for new records
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Label, Textarea, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, useToast, ToastProvider, ToastViewport } from '@/components/ui'
import { AppHeader } from '@/components/layout'
import { formatDate, formatCurrency } from '@/lib/utils'
import { MOCK_RETURNS, MOCK_TRIAGE_ITEMS, MOCK_PRODUCTS, MOCK_CUSTOMERS, MOCK_SHOPIFY_STORES } from '@/lib/data'
import { Search, Plus, Download, Eye, FileText, LayoutDashboard, BarChart3, ArrowDownUp } from 'lucide-react'
import { Return, TriageItem } from '@/lib/types'; // Assuming Return and TriageItem are exported from types.ts

export default function FeaturePage() {
  const params = useParams()
  const slug = (params.feature as string) ?? ''
  const { toast } = useToast();

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedTriageItem, setSelectedTriageItem] = useState<string | null>(null)

  // State for mock data manipulation
  const [returns, setReturns] = useState<Return[]>(MOCK_RETURNS);
  const [triageItems, setTriageItems] = useState<TriageItem[]>(MOCK_TRIAGE_ITEMS);

  // Helper for unique IDs
  const generateId = () => uuidv4();

  // ── Feature 1: Return Request Intake (/dashboard/intake) ──────────────────────
  if (slug === 'intake') {
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [orderNumber, setOrderNumber] = useState('');
    const [productName, setProductName] = useState('');
    const [quantity, setQuantity] = useState<number>(1);
    const [reasonForReturn, setReasonForReturn] = useState('');
    const [returnType, setReturnType] = useState<'refund' | 'exchange' | 'store_credit'>('refund');
    const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

    const validateForm = () => {
      const errors: { [key: string]: string } = {};
      if (!customerName.trim()) errors.customerName = 'Customer name is required.';
      if (!customerEmail.trim()) errors.customerEmail = 'Customer email is required.';
      if (!orderNumber.trim()) errors.orderNumber = 'Order number is required.';
      if (!productName.trim()) errors.productName = 'Product name is required.';
      if (quantity <= 0) errors.quantity = 'Quantity must be at least 1.';
      if (!reasonForReturn.trim()) errors.reasonForReturn = 'Reason for return is required.';
      setFormErrors(errors);
      return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!validateForm()) {
        toast({
          variant: 'error',
          title: 'Submission failed',
          description: 'Please correct the errors in the form.',
        });
        return;
      }

      const newReturnId = generateId();
      const newTriageItemId = generateId();
      const now = new Date().toISOString();

      const existingCustomer = MOCK_CUSTOMERS.find(c => c.email.toLowerCase() === customerEmail.toLowerCase());
      const customerId = existingCustomer ? existingCustomer.id : generateId();
      const storeId = MOCK_SHOPIFY_STORES[0]?.id || generateId();

      const newReturn: Return = {
        id: newReturnId,
        storeId: storeId,
        customerId: customerId,
        customerName: customerName,
        orderId: orderNumber,
        returnType: returnType,
        requestDate: now,
        status: 'Pending Review',
        createdAt: now,
        updatedAt: now,
      };

      const newTriageItem: TriageItem = {
        id: newTriageItemId,
        returnId: newReturnId,
        orderNumber: orderNumber,
        customerName: customerName,
        productName: productName,
        reason: reasonForReturn,
        status: 'Pending Review',
        priority: 'Medium',
        createdAt: now,
        updatedAt: now,
      };

      setReturns(prev => [...prev, newReturn]);
      setTriageItems(prev => [...prev, newTriageItem]);

      toast({