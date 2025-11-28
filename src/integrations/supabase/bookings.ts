import { supabase } from './client';
import type { Booking, Location } from '@/types/booking';

// Check if Supabase is properly configured
const isSupabaseConfigured = () => {
  return !!(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
};

/**
 * Transform frontend Booking object to database format
 */
function bookingToDbFormat(booking: Booking) {
  return {
    id: booking.id,
    user_name: booking.userName || '',
    user_phone: booking.userPhone || '',
    pickup_location: booking.startLocation as unknown as Record<string, unknown>,
    drop_location: booking.endLocation as unknown as Record<string, unknown>,
    taxi_tier: booking.tier,
    distance: booking.distance,
    fare: booking.fare,
    status: booking.status,
    taxi_id: booking.taxiId || null,
    eta: booking.eta || null,
    timestamp: booking.timestamp,
  };
}

/**
 * Transform database record to frontend Booking object
 */
function dbToBookingFormat(dbRecord: {
  id: string;
  user_name: string;
  user_phone: string;
  pickup_location: unknown;
  drop_location: unknown;
  taxi_tier: string;
  distance: number;
  fare: number;
  status: string;
  taxi_id: string | null;
  eta: number | null;
  timestamp: number;
}): Booking {
  return {
    id: dbRecord.id,
    userName: dbRecord.user_name,
    userPhone: dbRecord.user_phone,
    startLocation: dbRecord.pickup_location as Location,
    endLocation: dbRecord.drop_location as Location,
    tier: dbRecord.taxi_tier as 'economy' | 'standard' | 'premium',
    distance: dbRecord.distance,
    fare: dbRecord.fare,
    status: dbRecord.status as 'pending' | 'assigned' | 'in-progress' | 'completed' | 'cancelled',
    taxiId: dbRecord.taxi_id || undefined,
    eta: dbRecord.eta || undefined,
    timestamp: dbRecord.timestamp,
  };
}

/**
 * Save a booking to the database
 */
export async function saveBooking(booking: Booking): Promise<{ success: boolean; error?: string }> {
  try {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase not configured. Please check your .env file.' };
    }

    const dbBooking = bookingToDbFormat(booking);
    
    const { error } = await supabase
      .from('bookings')
      .insert([dbBooking]);

    if (error) {
      console.error('Error saving booking to database:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Unexpected error saving booking:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

/**
 * Fetch all bookings from the database
 */
export async function fetchAllBookings(limit: number = 50): Promise<{ bookings: Booking[]; error?: string }> {
  try {
    if (!isSupabaseConfigured()) {
      return { bookings: [], error: 'Supabase not configured. Please check your .env file.' };
    }

    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching bookings:', error);
      return { bookings: [], error: error.message };
    }

    const bookings = (data || []).map(dbToBookingFormat);
    return { bookings };
  } catch (error) {
    console.error('Unexpected error fetching bookings:', error);
    return { 
      bookings: [], 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

/**
 * Fetch bookings for a specific user by phone number
 */
export async function fetchUserBookings(userPhone: string): Promise<{ bookings: Booking[]; error?: string }> {
  try {
    if (!isSupabaseConfigured()) {
      return { bookings: [], error: 'Supabase not configured. Please check your .env file.' };
    }

    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('user_phone', userPhone)
      .order('timestamp', { ascending: false });

    if (error) {
      console.error('Error fetching user bookings:', error);
      return { bookings: [], error: error.message };
    }

    const bookings = (data || []).map(dbToBookingFormat);
    return { bookings };
  } catch (error) {
    console.error('Unexpected error fetching user bookings:', error);
    return { 
      bookings: [], 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

/**
 * Update the status of an existing booking
 */
export async function updateBookingStatus(
  bookingId: string, 
  status: 'pending' | 'assigned' | 'in-progress' | 'completed' | 'cancelled'
): Promise<{ success: boolean; error?: string }> {
  try {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase not configured. Please check your .env file.' };
    }

    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', bookingId);

    if (error) {
      console.error('Error updating booking status:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Unexpected error updating booking status:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

