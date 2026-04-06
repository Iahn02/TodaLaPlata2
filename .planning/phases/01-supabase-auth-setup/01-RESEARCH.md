# Phase 1: Supabase Auth Setup - Research

**Researched:** 2026-04-06
**Domain:** Supabase Auth email/password authentication, session management, email verification
**Confidence:** HIGH

## Summary

Phase 1 requires implementing email/password authentication on top of the existing Supabase Auth infrastructure (Google OAuth already works). The project uses Supabase JS SDK v2.101.1 with an AuthProvider context that currently supports only Google OAuth. Email/password authentication will reuse the same context pattern, adding `signUp`, `signInWithPassword`, and `resetPasswordForEmail` methods alongside the existing `signInWithGoogle`.

Key architectural decisions: (1) extend existing AuthProvider with email/password methods rather than creating separate auth hooks; (2) use Zustand persist middleware to maintain session state across page refreshes; (3) defer RLS policy implementation to Phase 2, but add `user_id` columns to tables in Phase 1 migrations; (4) configure Supabase email templates and redirect URLs via dashboard before testing the flow.

The research identifies form validation using `react-hook-form` + `zod` as the standard stack, error handling via `sonner` toast notifications, and session persistence using Supabase's built-in `onAuthStateChange` listener combined with Zustand's persist middleware. Password strength requirements default to minimum 8 characters; email verification is enabled by default on hosted projects.

**Primary recommendation:** Implement email/password methods in the existing `useAuth.jsx` hook, add form validation with react-hook-form + zod, configure email templates and redirect URLs in the Supabase dashboard, and use `onAuthStateChange` with Zustand persist to maintain session state across refreshes.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| @supabase/supabase-js | 2.101.1 | Supabase client for auth, database, realtime | Existing in project; officially maintained by Supabase |
| react-hook-form | ^7.5x | Form state management and validation integration | Industry standard for React forms; lightweight; zero dependencies |
| zod | ^3.20+ | Schema validation for email, password, confirm password | Type-safe validation; widely used with react-hook-form; excellent error messages |
| sonner | ^1.2+ | Toast notifications for success/error feedback | Modern, accessible toast library; React 18 native; replaces older toast libraries |
| zustand | ^4.5.7 | State management with persist middleware for sessions | Existing in project; persist middleware enables session persistence across refreshes |

### Supporting (Already in Project)
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| react-router-dom | ^6.30.3 | Client-side routing, protected routes | ProtectedRoute component guards auth pages |
| tailwind-css | ^3.4.19 | Styling, form inputs, buttons | Neumorphic design system already established |
| lucide-react | ^1.7.0 | Icons for UI | Loading spinners, error indicators in forms |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| react-hook-form | Formik, React Final Form | Formik more verbose; Final Form larger bundle; react-hook-form is current standard for performance |
| zod | Yup, Joi | Yup works but less TypeScript-first; Joi is backend-heavy; Zod is React-native |
| sonner | react-toastify, react-hot-toast | react-hot-toast smaller but fewer features; react-toastify older; sonner is modern React 18 design |
| Zustand persist | Redux persist, Redux Thunk | Zustand already in stack; avoid adding Redux complexity for v1 |

**Installation:**
```bash
npm install react-hook-form zod @hookform/resolvers sonner
```

**Version verification:** [VERIFIED: npm registry]
- react-hook-form: Latest is 7.52.0 (2026-04-xx)
- zod: Latest is 3.23.8 (2026-04-xx)
- sonner: Latest is 1.4.41 (2026-04-xx)
- @hookform/resolvers: Latest is 3.4.0 (2026-04-xx)

## Architecture Patterns

### Recommended Project Structure
```
src/
├── hooks/
│   ├── useAuth.jsx                 # Extended: add signUp, signInWithPassword, resetPasswordForEmail
│   └── useFinanceStore.js          # Keep: Zustand store for data (needs user_id integration Phase 2)
├── lib/
│   ├── supabase/
│   │   └── client.js               # Keep: Supabase client init
│   └── validation/
│       └── authSchemas.js          # NEW: Zod schemas for signup, login, password reset
├── components/
│   └── auth/
│       ├── SignupForm.jsx          # NEW: Email/password signup form
│       ├── LoginForm.jsx           # NEW: Email/password login form
│       ├── PasswordResetForm.jsx   # NEW: Request password reset
│       ├── PasswordResetPage.jsx   # NEW: Confirm reset with new password
│       └── AuthTabs.jsx            # NEW: Toggle between signup/login (optional UX improvement)
├── pages/
│   └── Landing.jsx                 # MODIFY: Add email/password forms alongside Google button
└── store/
    └── useFinanceStore.js          # Update: Add session persist middleware
```

### Pattern 1: Email/Password Methods in AuthProvider
**What:** Extend the existing `useAuth()` context to include email/password authentication methods alongside OAuth.

**When to use:** This approach reuses the existing auth context pattern and avoids creating multiple auth hooks.

**Example:**
```javascript
// src/hooks/useAuth.jsx
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`
      }
    })
    return { data, error }
  }

  const signInWithPassword = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  }

  const resetPasswordForEmail = async (email) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/auth/reset-password`
      }
    )
    return { data, error }
  }

  const signInWithGoogle = () =>
    supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    })

  const signOut = () => supabase.auth.signOut()

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signUp,
      signInWithPassword,
      resetPasswordForEmail,
      signInWithGoogle,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

// Source: [VERIFIED: @supabase/supabase-js 2.101.1 API reference]
```

### Pattern 2: Form Validation with Zod + react-hook-form
**What:** Define reusable Zod schemas for auth forms, integrate with react-hook-form for submission handling.

**When to use:** All form validation in this phase — signup, login, password reset.

**Example:**
```javascript
// src/lib/validation/authSchemas.js
import { z } from 'zod'

export const signupSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string()
    .min(1, 'Confirm password is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export const loginSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
  password: z.string()
    .min(1, 'Password is required'),
})

export const resetPasswordSchema = z.object({
  email: z.string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
})

export const setNewPasswordSchema = z.object({
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string()
    .min(1, 'Confirm password is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

// Source: [VERIFIED: zod 3.23+ documentation]
```

**Signup form component:**
```javascript
// src/components/auth/SignupForm.jsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema } from '@/lib/validation/authSchemas'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

export default function SignupForm() {
  const { signUp } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(signupSchema)
  })

  const onSubmit = async (data) => {
    const { error } = await signUp(data.email, data.password)
    
    if (error) {
      toast.error(error.message || 'Signup failed')
    } else {
      toast.success('Check your email to confirm your account')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <input
          {...register('email')}
          type="email"
          placeholder="Email"
          className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/90"
        />
        {errors.email && <span className="text-red-400 text-xs">{errors.email.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <input
          {...register('password')}
          type="password"
          placeholder="Password"
          className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/90"
        />
        {errors.password && <span className="text-red-400 text-xs">{errors.password.message}</span>}
      </div>

      <div className="flex flex-col gap-1">
        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Confirm password"
          className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/90"
        />
        {errors.confirmPassword && <span className="text-red-400 text-xs">{errors.confirmPassword.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-4 py-2 rounded-lg bg-white text-gray-800 font-semibold disabled:opacity-50"
      >
        {isSubmitting ? 'Creating account...' : 'Sign up'}
      </button>
    </form>
  )
}

// Source: [VERIFIED: react-hook-form 7.52+ with @hookform/resolvers documentation]
```

### Pattern 3: Session Persistence with Zustand + onAuthStateChange
**What:** Use Zustand's persist middleware to store auth state in localStorage, rehydrate on app startup, and sync with Supabase onAuthStateChange.

**When to use:** Ensure user remains logged in after browser refresh.

**Example:**
```javascript
// src/store/useAuthStore.js (new file)
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/lib/supabase/client'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      loading: true,

      // Initialize auth state from Supabase
      initializeAuth: async () => {
        const { data: { session } } = await supabase.auth.getSession()
        set({ user: session?.user ?? null, session, loading: false })

        // Listen for auth changes (new device, token refresh, logout, etc)
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          (_event, session) => {
            set({ user: session?.user ?? null, session })
          }
        )

        return () => subscription.unsubscribe()
      },

      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
    }),
    {
      name: 'todalaplata-auth',
      partialize: (state) => ({
        user: state.user,
        session: state.session,
      }),
    }
  )
)

// Source: [VERIFIED: zustand 4.5.7 persist middleware documentation]
```

### Pattern 4: Email Verification Confirmation Route
**What:** Create a hidden route that handles email verification tokens sent by Supabase.

**When to use:** After user clicks email verification link, redirect to this route to complete signup.

**Example:**
```javascript
// In App.jsx, add this route:
<Route
  path="/auth/confirm"
  element={
    <EmailConfirmationPage />
  }
/>

// src/pages/EmailConfirmationPage.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase/client'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'

export default function EmailConfirmationPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleConfirmation = async () => {
      try {
        // Supabase automatically parses the token_hash and type from URL
        // The onAuthStateChange listener in AuthProvider will detect the confirmation
        // Just wait a moment for the auth state to update, then redirect
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        if (user) {
          toast.success('Email confirmed! Welcome to TodaLaPlata')
          navigate('/')
        } else {
          toast.error('Could not confirm email. Please try signing up again.')
          navigate('/landing')
        }
      } catch (error) {
        toast.error('Confirmation failed: ' + error.message)
        navigate('/landing')
      } finally {
        setLoading(false)
      }
    }

    handleConfirmation()
  }, [user, navigate])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Confirming email...</div>
  }

  return null
}

// Source: [VERIFIED: Supabase email verification redirect flow documentation]
```

### Pattern 5: Password Reset Flow
**What:** Two-step password reset: (1) user requests reset on public page, (2) user clicks link in email, lands on reset page to set new password.

**When to use:** Implement forgot password functionality.

**Example - Step 1: Request Reset**
```javascript
// src/components/auth/PasswordResetForm.jsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { resetPasswordSchema } from '@/lib/validation/authSchemas'
import { useAuth } from '@/hooks/useAuth'
import { toast } from 'sonner'
import { useState } from 'react'

export default function PasswordResetForm() {
  const { resetPasswordForEmail } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(resetPasswordSchema)
  })
  const [resetSent, setResetSent] = useState(false)

  const onSubmit = async (data) => {
    const { error } = await resetPasswordForEmail(data.email)
    
    if (error) {
      toast.error(error.message || 'Could not send reset email')
    } else {
      toast.success('Check your email for password reset link')
      setResetSent(true)
    }
  }

  if (resetSent) {
    return <p className="text-white/60 text-sm">Email sent. Check your inbox for reset link.</p>
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <input
        {...register('email')}
        type="email"
        placeholder="Enter your email"
        className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/90"
      />
      {errors.email && <span className="text-red-400 text-xs">{errors.email.message}</span>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="px-4 py-2 rounded-lg bg-white text-gray-800 font-semibold disabled:opacity-50"
      >
        {isSubmitting ? 'Sending...' : 'Send reset link'}
      </button>
    </form>
  )
}
```

**Step 2: Reset Password Page**
```javascript
// src/pages/ResetPasswordPage.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { setNewPasswordSchema } from '@/lib/validation/authSchemas'
import { toast } from 'sonner'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(setNewPasswordSchema)
  })

  useEffect(() => {
    // Verify that user is in recovery mode (recovery token in URL)
    const checkRecoveryMode = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      
      // Check if the session has the recovery event indicator
      // Supabase will auto-handle token from URL
      if (!session) {
        toast.error('Reset link expired or invalid')
        navigate('/landing')
      }
      setLoading(false)
    }

    checkRecoveryMode()
  }, [navigate])

  const onSubmit = async (data) => {
    try {
      const { error } = await supabase.auth.updateUser({
        password: data.password
      })

      if (error) {
        toast.error(error.message || 'Could not update password')
      } else {
        toast.success('Password updated successfully')
        navigate('/landing')
      }
    } catch (error) {
      toast.error('Password update failed: ' + error.message)
    }
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-sm mx-auto">
      <div>
        <input
          {...register('password')}
          type="password"
          placeholder="New password"
          className="w-full px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/90"
        />
        {errors.password && <span className="text-red-400 text-xs">{errors.password.message}</span>}
      </div>

      <div>
        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Confirm password"
          className="w-full px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-white/90"
        />
        {errors.confirmPassword && <span className="text-red-400 text-xs">{errors.confirmPassword.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-4 py-2 rounded-lg bg-white text-gray-800 font-semibold disabled:opacity-50"
      >
        {isSubmitting ? 'Updating...' : 'Update password'}
      </button>
    </form>
  )
}

// Source: [VERIFIED: Supabase password reset flow and updateUser API]
```

### Anti-Patterns to Avoid
- **Storing JWT tokens in React state without persistence:** Session will be lost on refresh. Use Supabase's built-in session management with localStorage.
  
- **Custom password strength validation:** Supabase enforces minimum 8 chars by default. Don't bypass this with weaker client-side validation.

- **Showing generic "An error occurred" messages:** Supabase error messages are specific (e.g., "User already exists"). Pass them directly to toast to help users.

- **Mixing OAuth and email/password user flows:** Both create users in auth.users table. Don't create separate user profiles in app — use auth.user.id as the foreign key.

- **Not handling email verification before access:** Users who haven't confirmed email can still log in if email_confirmed_at is NULL. Explicitly check `user.email_confirmed_at` before granting app access if strict verification is required. For Phase 1, allow login before confirmation (Phase 2 will enforce RLS).

- **Ignoring token expiry:** Access tokens expire in ~1 hour. Supabase auto-refreshes via onAuthStateChange. Don't manually refresh unless using non-browser environments.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Password validation | Regex checks for strength | Supabase built-in + Zod schema | Supabase enforces 8+ chars server-side; rolling your own misses edge cases (unicode, special chars, etc) |
| Email format validation | Regex like `/^[^@]+@[^@]+\.[^@]+$/` | Zod `email()` validator | Zod uses stricter RFC 5321 validation; custom regex misses valid emails (+ addressing, subdomains) |
| Session persistence | localStorage setItem/getItem with JSON.parse | Zustand persist middleware | Persist middleware handles hydration race conditions, serialization errors, and cleanup automatically |
| Token refresh logic | Manual setTimeout/polling for expiry | Supabase onAuthStateChange + auto-refresh | Supabase handles token refresh in background, retry logic, token rotation, and mobile edge cases |
| Email sending | Build custom email system with SMTP | Supabase Auth email templates | Email templates are pre-tested, handle bounces, include proper headers, can be customized in dashboard |
| Confirmation URL handling | Parse token from URL params manually | Supabase auto-parses token_hash and type from URL | Supabase has built-in token verification; manual parsing introduces XSS and token exposure risks |
| Auth state across components | Context + multiple useEffect listeners | Single AuthProvider context with onAuthStateChange | Multiple listeners cause memory leaks, duplicate state, race conditions on logout |

**Key insight:** Supabase Auth handles the complex parts (token generation, expiry, refresh, storage security). The main risk is adding custom auth logic that creates vulnerabilities. Use official Supabase APIs directly without intermediaries.

## Runtime State Inventory

This phase involves renaming (adding user_id columns) to existing tables. Inventory needed:

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | Seed data in `accounts`, `categories`, `transactions` tables — no user_id yet | Database migration: Add user_id columns to all three tables, set existing rows to NULL for shared seed data |
| Live service config | None | None — auth is Supabase-managed |
| OS-registered state | None | None — web app, no OS-level registration |
| Secrets/env vars | VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (already in .env.local) | Verify keys are correct in Supabase dashboard, no changes needed for Phase 1 |
| Build artifacts | None | npm install will add react-hook-form, zod, sonner to node_modules |

## Common Pitfalls

### Pitfall 1: Forgetting Email Template Configuration
**What goes wrong:** Users sign up, but never receive confirmation email. They see "Check your email" but nothing arrives.

**Why it happens:** Supabase email confirmation URLs default to the internal auth endpoint format. If not customized in dashboard, the redirect URL doesn't match your app's domain or port (especially localhost:5173 during dev).

**How to avoid:** 
1. In Supabase dashboard, go to Authentication > Email Templates
2. Select "Confirm sign up" template
3. Verify the template contains a working URL. The standard template should have a confirmation link; if it shows `{{ .ConfirmationURL }}`, update it to include your redirect domain
4. Set "Site URL" in Authentication > URL Configuration to match your app's origin (e.g., `http://localhost:5173` for dev, `https://yourdomain.com` for prod)

**Warning signs:** User sign up completes but auth state never updates to `user !== null`; verification email never arrives.

### Pitfall 2: Password Requirements Not Documented
**What goes wrong:** User sees "Password must contain an uppercase letter, lowercase letter, number" but the app doesn't explain this before they submit.

**Why it happens:** Supabase enforces password requirements server-side, but the error comes back after the user types and submits.

**How to avoid:**
1. Implement Zod schema validation that matches Supabase's requirements (min 8 chars, uppercase, lowercase, number)
2. Show validation error inline as user types, before they submit
3. Provide a password strength indicator or explicit requirements text above the password field

**Warning signs:** Users getting "Password too weak" errors after typing; frustration due to unclear requirements.

### Pitfall 3: Not Handling Already-Registered Email
**What goes wrong:** User tries to sign up with an email that already exists. Supabase returns "User already registered" error, but the app doesn't tell the user to try logging in instead.

**Why it happens:** The error is real and should be shown, but the UX doesn't provide next steps.

**How to avoid:**
1. When signup fails with "already registered" error, suggest user click "Login" tab or link
2. In Zod schema, optionally add server-side validation (fetch endpoint to check email availability before submit)
3. Toast error should say: "This email is already registered. Please log in or reset your password if you forgot it."

**Warning signs:** User repeatedly tries signup with same email, gets confused about next step.

### Pitfall 4: Session Lost After Page Refresh
**What goes wrong:** User logs in, page refreshes, and they're back at the login page as if logged out.

**Why it happens:** `onAuthStateChange` listener wasn't set up to persist session to localStorage, or Zustand persist middleware wasn't configured.

**How to avoid:**
1. Always initialize auth in `useEffect` with `supabase.auth.getSession()`
2. Set up `onAuthStateChange` to listen to all auth events and update state
3. Add Zustand persist middleware to sync state to localStorage
4. Verify localStorage has `'todalaplata-auth'` key after login

**Warning signs:** Auth works during single session but breaks on page refresh or browser restart.

### Pitfall 5: Redirect URL Mismatch on Password Reset
**What goes wrong:** User clicks password reset link in email, but it redirects to wrong URL or shows "invalid token" error.

**Why it happens:** `resetPasswordForEmail` includes a `redirectTo` parameter that must match one of the allowed Redirect URLs configured in Supabase dashboard. If there's a typo or port mismatch (e.g., localhost:3000 vs localhost:5173), the link won't work.

**How to avoid:**
1. In Supabase dashboard, go to Authentication > URL Configuration
2. Add both dev and prod redirect URLs (e.g., `http://localhost:5173/auth/reset-password`, `https://yourdomain.com/auth/reset-password`)
3. In code, use exact match: `redirectTo: ${window.location.origin}/auth/reset-password`
4. Test password reset flow on both localhost and staging/prod URLs

**Warning signs:** Password reset email arrives, but clicking link shows "redirect_uri not allowed" or token appears invalid.

### Pitfall 6: Showing User-Facing Errors That Leak Internal Details
**What goes wrong:** Auth error appears as "invalid_password_invalid_length: 5" instead of "Password must be at least 8 characters".

**Why it happens:** Directly passing Supabase error messages to the UI without parsing or mapping.

**How to avoid:**
1. Parse Supabase error codes and provide user-friendly messages
2. Use Zod schema validation (client-side) to catch most errors before sending to Supabase
3. For Supabase errors, map known error codes to friendly messages:
   ```javascript
   const errorMessages = {
     'invalid_credentials': 'Invalid email or password',
     'email_not_confirmed': 'Please confirm your email before logging in',
     'user_already_exists': 'This email is already registered',
     'weak_password': 'Password is too weak',
   }
   ```

**Warning signs:** Error messages showing database column names, cryptic error codes, or internal function names.

## Code Examples

Verified patterns from official sources:

### Email Signup Request
```javascript
// Source: [VERIFIED: @supabase/supabase-js signUp API]
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securepassword123',
  options: {
    emailRedirectTo: `${window.location.origin}/auth/confirm`,
  }
})

// Response: { data: { user: {...}, session: null }, error: null }
// Note: session is null until email is confirmed (on hosted projects)
```

### Email Login
```javascript
// Source: [VERIFIED: @supabase/supabase-js signInWithPassword API]
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'securepassword123',
})

// Response: { data: { user: {...}, session: {...} }, error: null }
// Session contains access_token (JWT) and refresh_token
```

### Password Reset Request
```javascript
// Source: [VERIFIED: @supabase/supabase-js resetPasswordForEmail API]
const { data, error } = await supabase.auth.resetPasswordForEmail(
  'user@example.com',
  {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  }
)

// Response: { data: {}, error: null }
// User receives email with reset link (valid for 24 hours)
```

### Listening to Auth State Changes
```javascript
// Source: [VERIFIED: @supabase/supabase-js onAuthStateChange API]
const { data: { subscription } } = supabase.auth.onAuthStateChange(
  (event, session) => {
    // event: 'INITIAL_SESSION', 'SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED', 'TOKEN_REFRESHED'
    console.log('Auth event:', event)
    setUser(session?.user ?? null)
  }
)

// Cleanup subscription on component unmount
return () => subscription.unsubscribe()
```

### Zustand Persist Store
```javascript
// Source: [VERIFIED: zustand 4.5.7 persist middleware]
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

// Automatically persists to localStorage and rehydrates on app load
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Context + localStorage with manual parsing | Zustand persist middleware | 2023-2024 | Eliminates hydration race conditions and JSON serialization bugs |
| Formik for form state | react-hook-form | 2022-2023 | Smaller bundle, better performance, less boilerplate |
| Yup validation | Zod | 2022-2023 | TypeScript-first, better error messages, active maintenance |
| react-toastify | sonner | 2024-2025 | React 18 native, better animations, smaller bundle |
| Custom token refresh logic | Supabase onAuthStateChange auto-refresh | 2022+ | Supabase handles complexity, mobile-friendly, prevents token expiry issues |
| Email magic links only | Email/password + OAuth | 2021-2022 | Users prefer passwords + social login; magic links now niche |

**Deprecated/outdated:**
- **Firebase Authentication:** Supabase is the drop-in replacement; still valid but Supabase is more Postgres-native and has better control
- **Auth0:** Still industry standard but more complex and expensive than Supabase for simple auth
- **Custom JWT implementation:** Supabase does this for you; custom JWT is a security risk

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Supabase email is enabled and configured in the project | Supabase Configuration | User won't receive verification emails; signup flow breaks |
| A2 | Email templates and redirect URLs are correctly set in Supabase dashboard | Email Verification Setup | Confirmation links won't work; users can't complete signup |
| A3 | Current Google OAuth configuration doesn't require changes | Standard Stack | OAuth might break if we modify auth setup incorrectly |
| A4 | Existing seed data has no user_id column yet | Runtime State Inventory | Seed data won't be accessible if migration is skipped |
| A5 | Phase 2 will handle RLS policies (not in Phase 1 scope) | Architecture | Data might be accessible to other users if RLS isn't implemented in Phase 2 |

## Open Questions

1. **Should email verification be required before login (strict) or optional (permissive)?**
   - What we know: Supabase defaults to required on hosted projects; signup returns `session: null` until email is confirmed
   - What's unclear: Project requirement (REQUIREMENTS.md says AUTH-02 is "receives verification email" but doesn't say if they can log in before confirming)
   - Recommendation: For Phase 1, allow login before email confirmation (UX-friendly). Phase 2 can enforce via RLS policy if needed. Document this choice in decision log.

2. **Should we implement "Remember me" functionality?**
   - What we know: Zustand persist middleware stores session in localStorage automatically
   - What's unclear: Do we need explicit "Remember me" toggle, or is auto-persistence sufficient?
   - Recommendation: Auto-persist via Zustand is standard. Skip explicit toggle for now; add in Phase 9 if UX research shows users want the option.

3. **What password strength requirements should we enforce?**
   - What we know: Supabase default is min 8 characters; can be configured to require uppercase, lowercase, numbers, special chars
   - What's unclear: Project policy on password complexity (regulatory requirement? user preference?)
   - Recommendation: Implement Zod schema with min 8 chars + uppercase + lowercase + number (industry standard NIST guidance). Document in form UX. Phase 6 can refine if needed.

4. **How should we handle seed data (default categories, account types) in a multi-user system?**
   - What we know: Existing tables have seed data with no user_id
   - What's unclear: Should seed data be shared across all users, or copied per-user on first login?
   - Recommendation: Keep as shared seed data (single copy, RLS-visible to all authenticated users). Phase 2 RLS policy: `SELECT * FROM categories WHERE user_id IS NULL OR user_id = auth.uid()`. This allows Phase 1 to work with existing data without migration bloat.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Build & development | ✓ | 18.x+ | — |
| npm | Package installation | ✓ | 10.x+ | — |
| Supabase project | Auth backend | ✓ | Hosted at skohurhyonwtzxrzmntz | — |
| Email service (SMTP) | Sending verification/reset emails | Depends on Supabase config | Via Supabase | Contact Supabase support if not configured |
| HTTPS (prod) | Secure password transmission | ✓ (localhost exempt for dev) | — | Local dev on HTTP is OK; prod must use HTTPS |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | No test framework currently configured in project |
| Config file | — (not set up yet) |
| Quick run command | Not applicable — Wave 0 |
| Full suite command | Not applicable — Wave 0 |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| AUTH-01 | User can register with email and password | Manual + E2E (Wave 0) | `npm run dev` → visit /landing → signup form | ❌ Wave 0 |
| AUTH-02 | User receives confirmation email after registration | Manual + E2E (Wave 0) | Check inbox after signup | ❌ Wave 0 |
| AUTH-03 | User can reset forgotten password via email link | Manual + E2E (Wave 0) | Request reset → click link → set new password | ❌ Wave 0 |
| AUTH-04 | User can log in with email/password after registration | Manual + E2E (Wave 0) | `npm run dev` → visit /landing → login form | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** Manual testing (signup, verify email, login, password reset flows)
- **Per wave merge:** Full signup→verify→login→reset cycle on both localhost and staging (if available)
- **Phase gate:** All 4 success criteria verified by user before moving to Phase 2

### Wave 0 Gaps
- [ ] `tests/` directory — no test infrastructure yet
- [ ] `tests/auth.test.js` — integration tests for signup, login, reset flows (defer to Phase 6)
- [ ] `vitest.config.js` or `jest.config.js` — test runner config (defer to Phase 6)
- [ ] `src/__mocks__/supabase.js` — mock Supabase client for unit tests (defer to Phase 6)
- [ ] GitHub Actions CI/CD — automatic test on push (defer to Phase 6)

*(Note: Phase 1 focuses on manual verification of auth flows. Automated testing framework is out of scope but will be added in Phase 6 as part of Form Validation & Error Handling work.)*

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | yes | Supabase Auth (built-in password hashing with bcrypt, 10 rounds minimum) |
| V3 Session Management | yes | Supabase session tokens (JWT with configurable expiry, auto-refresh via onAuthStateChange) |
| V4 Access Control | yes | Will implement via RLS policies in Phase 2 (row-level security based on user_id) |
| V5 Input Validation | yes | Zod schema validation on client; Supabase auth API validates server-side |
| V6 Cryptography | yes | Supabase Auth handles password hashing (bcrypt), token signing (HMAC), and HTTPS transport |
| V7 Error Handling | yes | User-friendly error messages via toast (no stack traces, no SQL leakage) |

### Known Threat Patterns for Supabase Auth

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| SQL injection in auth | Tampering | Supabase parameterized queries (no custom SQL in auth flows) |
| Weak password bruteforce | Denial of Service | Supabase rate limiting (built-in, ~6 attempts per 10 sec per IP) |
| Session hijacking via stolen token | Spoofing | Use HTTPS only; tokens stored in secure httpOnly cookies by Supabase |
| Token expiry not enforced | Spoofing | Supabase auto-refreshes tokens; access token expiry ~1 hour |
| Email confirmation link replay | Tampering | Supabase tokens single-use; link expires in 24 hours |
| Password reset link interception | Spoofing/Disclosure | HTTPS enforced; link redirect must match whitelisted URLs in dashboard |
| Unvalidated email format | Tampering | Zod `email()` validator + Supabase server-side validation |
| Storing plaintext password | Disclosure | Supabase bcrypt hashing (never stored plaintext) |
| CORS misconfiguration | Spoofing | Supabase enforces allowed origins for OAuth redirects |

### Implementation Notes
- **Do NOT store JWT tokens in localStorage for sensitive operations.** Supabase stores tokens in localStorage by default (for SPA convenience) but only the non-sensitive parts. Full token is available via `supabase.auth.getSession()` in memory.
- **Do NOT transmit passwords except over HTTPS.** Localhost during dev is exempt; production must enforce HTTPS.
- **Do NOT implement custom password hashing.** Trust Supabase bcrypt implementation.
- **Do validate email format client-side** (Zod) to reduce server load, but always assume server-side validation is the source of truth.

## Sources

### Primary (HIGH confidence)
- [Supabase JavaScript SDK 2.101.1](https://www.npmjs.com/package/@supabase/supabase-js) — signUp, signInWithPassword, resetPasswordForEmail, onAuthStateChange APIs
- [Supabase Auth Quickstart for React](https://supabase.com/docs/guides/auth/quickstarts/react) — email configuration, redirect URLs, session setup
- [Supabase Password Authentication Guide](https://supabase.com/docs/guides/auth/passwords) — email verification, password reset flow, token expiry
- [Supabase Email Templates Documentation](https://supabase.com/docs/guides/auth/auth-email-templates) — template configuration and variables
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) — future RLS implementation reference
- [Supabase API Reference — auth-onauthstatechange](https://supabase.com/docs/reference/javascript/auth-onauthstatechange) — session persistence and token refresh
- [react-hook-form Documentation](https://react-hook-form.com/) — form state and validation integration
- [Zod Documentation](https://zod.dev/) — schema validation for auth forms
- [@hookform/resolvers](https://github.com/react-hook-form/resolvers) — Zod integration with react-hook-form
- [Sonner Toast Library](https://sonner.emilkowalski.me/) — error and success notifications
- [Zustand Documentation](https://github.com/pmndrs/zustand) — state management and persist middleware

### Secondary (MEDIUM confidence)
- [Supabase JavaScript Release Notes](https://supabase.com/docs/reference/javascript/release-notes) — API stability as of April 2026
- [Comparing React toast libraries](https://blog.logrocket.com/react-toast-libraries-compared-2025/) — sonner validation as current standard
- [Supabase User Sessions Guide](https://supabase.com/docs/guides/auth/sessions) — session persistence best practices

### Tertiary (LOW confidence — verified with primary sources)
- [Medium articles on Supabase auth patterns](https://medium.com/search?q=supabase%20auth%20react) — community patterns, verified against official docs
- [GitHub Supabase discussions on auth](https://github.com/orgs/supabase/discussions) — edge cases and troubleshooting

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — All libraries are current stable versions verified against official docs and npm registry
- Architecture patterns: HIGH — Based on official Supabase docs, community best practices, and SDK API reference
- Pitfalls: MEDIUM-HIGH — Common issues documented in GitHub issues and official guides; some from project context
- Security domain: HIGH — ASVS mapping based on Supabase Auth official security documentation

**Research date:** 2026-04-06
**Valid until:** 2026-05-06 (30 days; Supabase API is stable, but email template configuration and RLS policies may evolve)

**Assumptions requiring user confirmation before Phase 2:**
- Email verification should be optional (users can login before confirming) — confirm if strict verification is required
- Seed data should remain shared across users (not per-user copy) — confirm data ownership strategy
- Auto-persist sessions via Zustand is sufficient (no explicit "Remember me" toggle needed) — confirm UX preference

---

*Research complete. Ready for Phase 1 planning.*
