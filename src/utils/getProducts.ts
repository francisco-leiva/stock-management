import type { PostgrestError } from '@supabase/supabase-js';
import { supabase } from './supabase';
import type { Products } from './supabase.types';

type ProductsTable = 'products' | 'products_public';

export async function getProducts(productsTable: ProductsTable) {
  const {
    data: productsData,
    error: productsError,
  }: { data: Products[] | null; error: PostgrestError | null } = await supabase
    .from(productsTable)
    .select('*');

  return { productsData, productsError };
}
