import type { SupabaseClient } from '@supabase/supabase-js';
import { weddingContentStrings } from '../strings';

export interface GuestWish {
  id: string;
  guestName: string;
  message: string;
  createdAt: string;
  approved: boolean;
}

interface SupabaseWishRow {
  id: string;
  guest_name: string;
  message: string;
  approved: boolean;
  created_at: string;
}

const WISHES_STORAGE_KEY = 'wedding_invitation_wishes_v1';
const WISHES_SEEDED_KEY = 'wedding_invitation_wishes_seeded_v1';

const DEFAULT_SAMPLE_WISHES: GuestWish[] = weddingContentStrings.sampleWishes.map(
  (wish) => ({
    ...wish,
    approved: true,
  })
);

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

let supabasePromise: Promise<SupabaseClient | null> | null = null;

function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (!supabaseUrl || !supabaseAnonKey) {
    return Promise.resolve(null);
  }
  if (!supabasePromise) {
    supabasePromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      })
    );
  }
  return supabasePromise;
}

function mapRowToWish(row: SupabaseWishRow): GuestWish {
  return {
    id: row.id,
    guestName: row.guest_name,
    message: row.message,
    createdAt: row.created_at,
    approved: row.approved,
  };
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function readLocalWishes(): GuestWish[] {
  try {
    const isSeeded = localStorage.getItem(WISHES_SEEDED_KEY);
    const raw = localStorage.getItem(WISHES_STORAGE_KEY);

    if (!isSeeded && !raw) {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(DEFAULT_SAMPLE_WISHES));
      localStorage.setItem(WISHES_SEEDED_KEY, '1');
      return DEFAULT_SAMPLE_WISHES;
    }

    const parsed: GuestWish[] = raw ? JSON.parse(raw) : [];
    return parsed.filter((wish) => wish.approved);
  } catch {
    return DEFAULT_SAMPLE_WISHES;
  }
}

export async function fetchApprovedWishes(): Promise<GuestWish[]> {
  const supabase = await getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('guest_wishes')
      .select('id, guest_name, message, approved, created_at')
      .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(100);

    if (!error && data) {
      return (data as SupabaseWishRow[]).map(mapRowToWish);
    }

    return [];
  }

  return readLocalWishes();
}

export async function submitGuestWish(input: {
  guestName: string;
  message: string;
}): Promise<GuestWish> {
  const cleanName = input.guestName.trim();
  const cleanMessage = input.message.trim();

  if (!cleanName || cleanName.length > 100 || !cleanMessage || cleanMessage.length > 500) {
    throw new Error('INVALID_WISH');
  }

  const supabase = await getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('guest_wishes')
      .insert({
        guest_name: cleanName,
        message: cleanMessage,
        approved: true,
      })
      .select('id, guest_name, message, approved, created_at')
      .single();

    if (error || !data) {
      throw new Error('SUPABASE_ERROR');
    }

    return mapRowToWish(data as SupabaseWishRow);
  }

  const newWish: GuestWish = {
    id: createId('wish'),
    guestName: cleanName,
    message: cleanMessage,
    createdAt: new Date().toISOString(),
    approved: true,
  };

  try {
    const existing = readLocalWishes();
    const updated = [newWish, ...existing].slice(0, 100);
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
    localStorage.setItem(WISHES_SEEDED_KEY, '1');
  } catch {
    throw new Error('STORAGE_ERROR');
  }

  return newWish;
}
