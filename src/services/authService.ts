import { getSupabaseClient } from "./supabaseClient";

export interface AuthFormValues {
  email: string;
  password: string;
}

export async function signUpWithEmail({ email, password }: AuthFormValues) {
  const { data, error } = await getSupabaseClient().auth.signUp({ email, password });
  if (error) throw new Error(error.message);

  return {
    hasSession: data.session !== null,
    email: data.user?.email ?? email,
  };
}

export async function signInWithEmail({ email, password }: AuthFormValues) {
  const { data, error } = await getSupabaseClient().auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);

  return data.session;
}

export async function signOutCurrentUser() {
  const { error } = await getSupabaseClient().auth.signOut();
  if (error) throw new Error(error.message);
}

