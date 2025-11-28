# SkyRide - Flying Taxi Booking Application

## 📱 App Description

SkyRide is an innovative flying taxi booking platform designed for Bengaluru's urban mobility needs. This creates a merge conflict

The platform provides an intuitive interface for users to:

- **Select Locations**: Choose pickup and destination points on an interactive map
- **Choose Service Tier**: Select from Economy, Standard, or Premium flying taxi options
- **Book Rides**: Complete bookings with user details and real-time fare calculation
- **Track Bookings**: View booking history and track active rides
- **Real-time Updates**: Monitor booking status and ETA

The application features a beautiful, modern UI built with React and TypeScript, integrated with Supabase for reliable data persistence.

## 🗄️ Database Schema

### Supabase Integration

This application uses **Supabase** (PostgreSQL) as the backend database for storing booking data. All bookings are persisted in the cloud with automatic backups and real-time capabilities.

### Database Schema Link

**Supabase Project**: [View Database Schema](https://supabase.com/dashboard/project/ljbngyeoexqyjhzvenqs/database/tables)

### Bookings Table Structure

The `bookings` table stores all flight taxi booking information:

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

### Indexes

- `bookings_timestamp_idx`: Index on `timestamp` (DESC) for faster recent bookings queries
- `bookings_user_phone_idx`: Index on `user_phone` for user-specific queries

### Row Level Security (RLS)

The table has RLS enabled with the following policies:
- **Insert**: Public insert allowed
- **Select**: Public read allowed
- **Update**: Public update allowed

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- npm or yarn
- A Supabase account ([Sign up here](https://supabase.com))

### Step 1: Clone the Repository

```bash
git clone <YOUR_GIT_URL>
cd skyride1
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Set Up Supabase

1. **Create a Supabase Project**:
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Note your Project URL and API keys

2. **Create Environment Variables**:
   - Create a `.env` file in the project root:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_public_key
   ```

3. **Set Up Database Schema**:
   - Open Supabase Dashboard → SQL Editor
   - Copy and run the SQL from `supabase-setup.sql`
   - Verify the `bookings` table was created in Table Editor

For detailed Supabase setup instructions, see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

### Step 4: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:8080` (or the port shown in terminal).

## 🧪 Data Persistence Verification

### End-to-End Testing

1. **Submit Data via Form**:
   - Navigate to the home page
   - Select pickup and destination locations
   - Choose a taxi tier
   - Enter name and phone number
   - Click "Confirm" to submit booking

2. **Verify in Supabase**:
   - Go to Supabase Dashboard → Table Editor → `bookings` table
   - Your booking should appear with all details
   - Or run in SQL Editor:
     ```sql
     SELECT * FROM bookings ORDER BY timestamp DESC;
     ```

3. **Retrieve and Display on Frontend**:
   - Navigate to `/history` page
   - Your booking should be displayed in the list
   - Verify all booking details are shown correctly

### Verification Checklist

- ✅ Form submission creates booking record
- ✅ Data persists in Supabase database
- ✅ Booking appears in History page
- ✅ Data persists after page refresh
- ✅ localStorage fallback works if database unavailable

## 🛠️ Technologies Used

This project is built with:

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn-ui (Radix UI primitives)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **State Management**: React Query (@tanstack/react-query)
- **Routing**: React Router DOM
- **Maps**: Leaflet & React Leaflet
- **Forms**: React Hook Form with Zod validation
- **Notifications**: Sonner (toast notifications)

## 📁 Project Structure

```
skyride1/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # shadcn-ui components
│   │   ├── BookingForm.tsx
│   │   ├── MapView.tsx
│   │   └── ...
│   ├── integrations/
│   │   └── supabase/       # Supabase integration
│   │       ├── client.ts   # Supabase client
│   │       ├── bookings.ts # Booking operations
│   │       └── types.ts    # Database types
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Home/Booking page
│   │   ├── History.tsx     # Booking history
│   │   └── NotFound.tsx
│   ├── types/              # TypeScript types
│   │   └── booking.ts
│   └── lib/                # Utilities
│       ├── taxi-config.ts
│       └── utils.ts
├── supabase-setup.sql      # Database schema SQL
├── SUPABASE_SETUP.md       # Detailed setup guide
└── .env                    # Environment variables (not in git)
```

## 🚢 Deployment

### Deploy via Lovable

Simply open [Lovable Project](https://lovable.dev/projects/951d0f9e-08ee-4a10-af35-9218efc5dd2a) and click on Share → Publish.

### Deploy to Vercel/Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting provider

3. Set environment variables in your hosting platform:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Editing Options

**Use Lovable**: Visit the [Lovable Project](https://lovable.dev/projects/951d0f9e-08ee-4a10-af35-9218efc5dd2a) and start prompting. Changes are automatically committed.

**Use Your IDE**: Clone the repo, make changes, and push. Changes will be reflected in Lovable.

**GitHub Codespaces**: Click "Code" → "Codespaces" → "New codespace" to edit directly in the browser.

## 🔒 Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_anon_public_key
```

**Important**: The `.env` file is gitignored. Never commit API keys to the repository.

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make your changes
3. Commit: `git commit -m "feat: add your feature"`
4. Push: `git push origin feat/your-feature`
5. Create a Pull Request

## 📝 License

This project is part of an academic assignment.

---

**Note**: This application requires a Supabase account and project to function. See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for detailed database setup instructions.
