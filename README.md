# The Wall of Aspirations

## Supabase Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a Supabase project from the Supabase dashboard.

3. Copy `.env.example` to `.env.local`, then paste your project values:

   ```bash
   VITE_SUPABASE_URL=
   VITE_SUPABASE_ANON_KEY=
   ```

   The URL and anon key are available in your Supabase project settings.

4. Run the migration in `supabase/migrations/001_create_stories.sql`.

   You can run it from the Supabase SQL editor, or through the Supabase CLI if
   your local project is linked:

   ```bash
   supabase db push
   ```

5. Start the project:

   ```bash
   npm run dev
   ```

Stories are loaded and submitted through the repository in
`src/lib/supabase/stories.ts`. Components use the Zustand store instead of
calling Supabase directly.
