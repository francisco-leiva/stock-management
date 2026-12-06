import type { PostgrestError } from '@supabase/supabase-js';
import { supabase } from './supabase';
import type { Products_admin } from './supabase.types';

export type ProductsTable = 'products_admin' | 'products_public';

export async function getProducts(productsTable: ProductsTable) {
  const {
    data: productsData,
    error: productsError,
  }: { data: Products_admin[] | null; error: PostgrestError | null } =
    await supabase.from(productsTable).select('*');

  return { productsData, productsError };
}
