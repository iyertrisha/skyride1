# SkyRide Supabase Database Setup Guide

This guide will help you set up the Supabase database for the SkyRide application.

## Prerequisites

- A Supabase account (sign up at [supabase.com](https://supabase.com))
- A Supabase project created

## Step 1: Create Your Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in your project details:
   - **Name**: SkyRide (or any name you prefer)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to your users
4. Click "Create new project"
5. Wait for the project to be created (takes 1-2 minutes)

## Step 2: Get Your Supabase Credentials

1. In your Supabase project dashboard, click on **Settings** (gear icon)
2. Go to **API** section
3. You'll need two values:
   - **Project URL** (under "Project URL")
   - **anon/public key** (under "Project API keys" → "anon public")

## Step 3: Set Up Environment Variables

1. In your project root (`skyride1` folder), create a `.env` file if it doesn't exist
2. Add the following variables:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_public_key_here
```

**Example:**
```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.abcdefghijklmnopqrstuvwxyz1234567890
```

3. **Important**: Make sure `.env` is in your `.gitignore` file to avoid committing secrets

## Step 4: Create the Database Table

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy and paste the entire contents of `supabase-setup.sql` file
4. Click **Run** (or press Ctrl+Enter)
5. You should see "Success. No rows returned" if everything worked

### Verify the Table Was Created

1. Go to **Table Editor** (left sidebar)
2. You should see a `bookings` table
3. Click on it to view the structure - it should have all the columns:
   - id
   - user_name
   - user_phone
   - pickup_location
   - drop_location
   - taxi_tier
   - distance
   - fare
   - status
   - taxi_id
   - eta
   - timestamp
   - created_at

## Step 5: Verify Row Level Security (RLS)

1. In **Table Editor**, click on the `bookings` table
2. Click on the **Policies** tab
3. You should see three policies:
   - "Allow insert bookings" (INSERT)
   - "Allow read bookings" (SELECT)
   - "Allow update status" (UPDATE)

If you don't see these policies, run the SQL setup script again.

## Step 6: Test the Connection

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open your app in the browser
3. Create a test booking:
   - Select pickup and destination locations
   - Choose a tier
   - Enter your name and phone
   - Click "Confirm"

4. Check if the booking was saved:
   - Go to Supabase dashboard → **Table Editor** → `bookings` table
   - You should see your new booking record

## Troubleshooting

### Error: "Failed to fetch" or Network Error

- **Check your environment variables**: Make sure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are correct
- **Check your Supabase project status**: Make sure your project is active
- **Check browser console**: Look for specific error messages

### Error: "relation 'bookings' does not exist"

- The table wasn't created. Go back to Step 4 and run the SQL script again

### Error: "new row violates row-level security policy"

- RLS policies weren't set up correctly. Go back to Step 4 and run the SQL script again
- Or manually check the Policies tab in Table Editor

### Bookings not appearing in database

- Check browser console for errors
- Verify your Supabase credentials in `.env`
- Make sure you've restarted your dev server after adding `.env` variables
- Check the Network tab in browser DevTools to see if requests are being made

### Environment variables not working

- Make sure your `.env` file is in the `skyride1` folder (project root)
- Restart your development server after creating/modifying `.env`
- In Vite, environment variables must start with `VITE_` to be accessible in the browser

## Next Steps

Once your database is set up and working:

1. **Test the History page**: Navigate to `/history` and verify bookings are loading
2. **Test error handling**: Try disconnecting from the internet and see if localStorage fallback works
3. **Optional - Add Authentication**: If you want user-specific bookings, you can add Supabase Auth
4. **Optional - Real-time Updates**: Use Supabase Realtime to get live booking status updates

## Database Schema Reference

| Column | Type | Description |
|--------|------|-------------|
| `id` | TEXT | Primary key - Booking ID (format: BK{timestamp}) |
| `user_name` | TEXT | Passenger name |
| `user_phone` | TEXT | Passenger phone number |
| `pickup_location` | JSONB | JSON object with `lat`, `lng`, and optional `address` |
| `drop_location` | JSONB | JSON object with `lat`, `lng`, and optional `address` |
| `taxi_tier` | TEXT | Tier selected ('economy', 'standard', or 'premium') |
| `distance` | DECIMAL(10,2) | Distance in kilometers |
| `fare` | DECIMAL(10,2) | Calculated fare amount |
| `status` | TEXT | Booking status ('pending', 'assigned', 'in-progress', 'completed', 'cancelled') |
| `taxi_id` | TEXT | Generated taxi identifier |
| `eta` | INTEGER | Estimated arrival time in minutes |
| `timestamp` | BIGINT | Unix timestamp of booking creation |
| `created_at` | TIMESTAMP | Server-side creation timestamp |

## Support

If you encounter issues:
1. Check the browser console for errors
2. Check Supabase dashboard logs (Settings → Logs)
3. Verify all steps were completed correctly
4. Make sure your Supabase project is active and not paused

