# ⚡ Quick Start Guide - FutureTodo

Get your FutureTodo app up and running in 5 minutes!

## 🎯 Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] pnpm (or npm) installed
- [ ] Supabase account created
- [ ] Git (optional, for version control)

## 📝 Step-by-Step Setup

### Step 1: Install Dependencies (1 min)

Open your terminal in the project directory and run:

```bash
pnpm install
```

Then install Supabase packages:

```bash
pnpm add @supabase/supabase-js @supabase/ssr
```

### Step 2: Set Up Supabase (2 mins)

1. **Create a Supabase Project**
   - Go to [https://app.supabase.com](https://app.supabase.com)
   - Click "New Project"
   - Choose a name and password
   - Wait for setup to complete (~2 mins)

2. **Run the SQL Setup**
   - Click "SQL Editor" in the left sidebar
   - Click "New Query"
   - Copy and paste the contents of `supabase-setup.sql`
   - Click "Run" or press `Ctrl+Enter`
   - You should see "Success" messages

3. **Get Your API Credentials**
   - Click "Settings" (gear icon) in the sidebar
   - Click "API" under Project Settings
   - Copy these two values:
     - Project URL (looks like: `https://xxxxx.supabase.co`)
     - `anon` `public` key (long string starting with `eyJ...`)

### Step 3: Configure Environment (30 sec)

1. The `.env.local` file already exists in your project
2. Open it and replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-key-here
```

**Important:** Make sure to use your actual values, not the placeholders!

### Step 4: Start the App (30 sec)

```bash
pnpm dev
```

### Step 5: Open in Browser (10 sec)

Navigate to [http://localhost:3000](http://localhost:3000)

You should see the FutureTodo app with a futuristic UI! 🎉

## ✅ Verification Checklist

Test these features to make sure everything works:

- [ ] Page loads with futuristic design
- [ ] Can add a new todo
- [ ] Can mark a todo as complete/incomplete
- [ ] Can edit a todo by clicking the edit button
- [ ] Can delete a todo
- [ ] Filter tabs (All, Active, Completed) work
- [ ] Statistics update correctly
- [ ] Progress bar shows accurate completion

## 🐛 Troubleshooting

### Issue: "Cannot connect to Supabase"
**Solution:** 
- Check your `.env.local` file has correct values
- Restart the dev server (`Ctrl+C` then `pnpm dev` again)
- Make sure there are no extra quotes or spaces in env vars

### Issue: "Table 'todo' does not exist"
**Solution:**
- Run the SQL from `supabase-setup.sql` in Supabase SQL Editor
- Make sure you selected the correct project

### Issue: TypeScript errors
**Solution:**
- These are expected during development
- The app will work at runtime despite TypeScript warnings
- Run `pnpm build` to see if there are critical errors

### Issue: Styles not loading
**Solution:**
- Clear your browser cache
- Make sure `globals.css` is imported in `layout.tsx`
- Restart the dev server

### Issue: "Module not found" errors
**Solution:**
- Run `pnpm install` again
- Delete `node_modules` and `.next` folders, then reinstall:
  ```bash
  rmdir /s /q node_modules .next
  pnpm install
  ```

## 🎨 Customization Quick Tips

### Change the App Title
Edit `app/layout.tsx`:
```typescript
title: "Your App Name"
```

### Change Colors
Edit `app/globals.css` and modify the CSS variables:
```css
--color-primary: #6366f1;  /* Change this */
--color-secondary: #ec4899; /* And this */
```

### Add Sample Todos
The SQL setup file includes sample data. Check `supabase-setup.sql` line 34.

## 🚀 Next Steps

Now that your app is running:

1. **Customize the Design**
   - Modify colors in `globals.css`
   - Update the title in `page.tsx`
   - Change fonts in `layout.tsx`

2. **Add Features**
   - Categories/tags
   - Due dates
   - Priority levels
   - Search functionality

3. **Deploy Your App**
   - Push to GitHub
   - Deploy to Vercel (free)
   - Set environment variables in Vercel

4. **Add Authentication** (optional)
   - Enable Supabase Auth
   - Add login/signup pages
   - Implement user-specific todos

## 📚 Documentation Links

- [Full README](./README.md) - Complete documentation
- [Project Summary](./PROJECT_SUMMARY.md) - Architecture details
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)

## 💡 Pro Tips

1. **Use the DevTools:** Open browser DevTools (F12) to see any errors
2. **Check Supabase Logs:** View real-time database logs in Supabase dashboard
3. **Hot Reload:** Changes save automatically - just edit and see updates!
4. **TypeScript:** Hover over variables to see type information
5. **Component Debugging:** Add `console.log()` to see what's happening

## 🆘 Need Help?

- Check the [GitHub Issues](https://github.com/yourusername/future-todo/issues)
- Read the [Supabase Documentation](https://supabase.com/docs)
- Visit the [Next.js Discord](https://discord.gg/nextjs)

---

**Estimated Total Setup Time:** ~5 minutes  
**Difficulty Level:** Beginner to Intermediate

Happy coding! 🚀✨
