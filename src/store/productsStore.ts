import { create } from 'zustand';
import type { ProductsView, Users } from '@/utils/supabase.types';

type ProductsStore = {
  prodList: ProductsView[];
  user: Users | null;
};

export const useProductsStore = create<ProductsStore>(() => ({
  prodList: [],
  user: null,
}));

export const setProdList = (newProdList: ProductsStore['prodList']) =>
  useProductsStore.setState({ prodList: newProdList });
export const setUser = (newUser: ProductsStore['user']) =>
  useProductsStore.setState({ user: newUser });
export const resetStore = () =>
  useProductsStore.setState(useProductsStore.getInitialState);
