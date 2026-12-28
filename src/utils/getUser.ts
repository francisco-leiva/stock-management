import type { PostgrestError } from '@supabase/supabase-js';
import { supabase } from './supabase';
import type { Users } from './supabase.types';

type UserResponse = {
  userError: string | PostgrestError;
  userData: Users | null;
};

const userResponse: UserResponse = {
  userError: '',
  userData: null,
};

export async function getUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    userResponse.userError = 'There is no active user. Please log in.';
    return userResponse;
  }

  const {
    data,
    error,
  }: { data: Users[] | null; error: PostgrestError | null } = await supabase
    .from('profiles')
    .select()
    .eq('id_user', user?.id);

  if (error) {
    userResponse.userError = error;
    return userResponse;
  }

  userResponse.userData = data ? data[0] : null;

  return userResponse;
}
