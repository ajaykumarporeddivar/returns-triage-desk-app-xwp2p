import {
  MOCK_CUSTOMERS,
  MOCK_PRODUCTS,
  MOCK_RETURNS,
  MOCK_TRIAGE_ITEMS,
} from '@/lib/data';
import { type Customer, type Product, type Return, type TriageItem } from '@/lib/types';
import { type NextRequest } from 'next/server';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

type SearchableItem = (Customer | Product | Return | TriageItem) & { _type: string };

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get('q') || '';
  const type = searchParams.get('type');

  const allSearchableItems: SearchableItem[] = [
    ...MOCK_CUSTOMERS.map(c => ({ ...c, _type: 'customer' })),
    ...MOCK_PRODUCTS.map(p => ({ ...p, _type: 'product' })),
    ...MOCK_RETURNS.map(r => ({ ...r, _type: 'return' })),
    ...MOCK_TRIAGE_ITEMS.map(t => ({ ...t, _type: 'triageItem' })),
  ];

  let results: SearchableItem[] = [];

  if (!q) {
    // If query is empty, return first 5 items from the primary entity (Triage Items)
    results = MOCK_TRIAGE_ITEMS.slice(0, 5).map(t => ({ ...t, _type: 'triageItem' }));
  } else {
    const queryLower = q.toLowerCase();
    const typeLower = type?.toLowerCase();

    const filteredItems = allSearchableItems.filter(item => {
      if (typeLower && item._type !== typeLower) {
        return false;
      }

      switch (item._type) {
        case 'customer':
          const customer = item as Customer;
          return (
            customer.firstName.toLowerCase().includes(queryLower) ||
            customer.lastName.toLowerCase().includes(queryLower) ||
            customer.email.toLowerCase().includes(queryLower)
          );
        case 'product':
          const product = item as Product;
          return (
            product.name.toLowerCase().includes(queryLower) ||
            product.sku.toLowerCase().includes(queryLower)
          );
        case 'return':
          const returnRecord = item as Return;
          return (
            returnRecord.orderId.toLowerCase().includes(queryLower) ||
            returnRecord.customerName.toLowerCase().includes(queryLower)
          );
        case 'triageItem':
          const triageItem = item as TriageItem;
          return (
            triageItem.orderNumber.toLowerCase().includes(queryLower) ||
            triageItem.customerName.toLowerCase().includes(queryLower) ||
            triageItem.productName.toLowerCase().includes(queryLower) ||
            triageItem.reason.toLowerCase().includes(queryLower)
          );
        default:
          return false;
      }
    });
    results = filteredItems.slice(0, 20); // Max 20 results
  }

  return Response.json(
    {
      ok: true,
      data: {
        results: results,
        total: results.length,
        query: q,
      },
    },
    { headers: CORS_HEADERS },
  );
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: CORS_HEADERS });
}