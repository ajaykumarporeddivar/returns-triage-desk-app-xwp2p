import {
  MOCK_CUSTOMERS,
  MOCK_PRODUCTS,
  MOCK_RETURNS,
  MOCK_RETURN_ITEMS,
  MOCK_SHOPIFY_STORES,
  MOCK_TRIAGE_ITEMS,
  STATS,
} from '@/lib/data';
import { type NextRequest } from 'next/server';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function GET(): Promise<Response> {
  return Response.json(
    {
      ok: true,
      data: {
        shopifyStores: { items: MOCK_SHOPIFY_STORES, total: MOCK_SHOPIFY_STORES.length },
        customers: { items: MOCK_CUSTOMERS, total: MOCK_CUSTOMERS.length },
        products: { items: MOCK_PRODUCTS, total: MOCK_PRODUCTS.length },
        returns: { items: MOCK_RETURNS, total: MOCK_RETURNS.length },
        returnItems: { items: MOCK_RETURN_ITEMS, total: MOCK_RETURN_ITEMS.length },
        triageItems: { items: MOCK_TRIAGE_ITEMS, total: MOCK_TRIAGE_ITEMS.length },
      },
      stats: STATS,
    },
    { headers: CORS_HEADERS },
  );
}

export async function POST(request: NextRequest): Promise<Response> {
  const body = await request.json();
  return Response.json(
    { ok: true, message: 'Demo mode — data not persisted', received: body },
    { status: 200, headers: CORS_HEADERS },
  );
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: CORS_HEADERS });
}