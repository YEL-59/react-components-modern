# 🚀 Modern React Components Setup Guide

This guide will walk you through setting up and using our modern React component library with **Zod**, **React Query**, **React Hook Form**, and **Shadcn/ui**.

## 📦 Installation

### Step 1: Install the Package

```bash
npm install @your-org/react-components
```

### Step 2: Install Peer Dependencies

```bash
npm install react react-dom
```

### Step 3: Install Additional Dependencies (if not already installed)

```bash
npm install @tanstack/react-query react-hook-form zod @hookform/resolvers
```

## ⚙️ Setup

### Step 1: Configure Tailwind CSS

Add our package to your `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@your-org/react-components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
}
```

### Step 2: Add CSS Variables

Add these CSS variables to your main CSS file (e.g., `src/index.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 84% 4.9%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 84% 4.9%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 94.1%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

### Step 3: Wrap Your App with Providers

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryProvider, ThemeProvider } from '@your-org/react-components'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryProvider>
      <ThemeProvider defaultTheme="system">
        <App />
      </ThemeProvider>
    </QueryProvider>
  </React.StrictMode>
)
```

## 🎯 Usage Examples

### 1. Basic Form with Zod + React Hook Form

```jsx
import React from 'react'
import { 
  useForm, 
  zodResolver, 
  z, 
  Button, 
  Input, 
  Form, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormControl, 
  FormMessage 
} from '@your-org/react-components'

// Define schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

function ContactForm() {
  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  const onSubmit = (data) => {
    console.log('Form data:', data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="your@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Your message..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Send Message</Button>
      </form>
    </Form>
  )
}
```

### 2. Data Fetching with React Query

```jsx
import React from 'react'
import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  Button, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent 
} from '@your-org/react-components'

function UserList() {
  const queryClient = useQueryClient()

  // Fetch users
  const { data: users, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await fetch('/api/users')
      if (!response.ok) throw new Error('Failed to fetch users')
      return response.json()
    },
  })

  // Delete user mutation
  const deleteUser = useMutation({
    mutationFn: async (userId) => {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete user')
      return response.json()
    },
    onSuccess: () => {
      // Refetch users after deletion
      queryClient.invalidateQueries(['users'])
    },
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div className="space-y-4">
      {users?.map((user) => (
        <Card key={user.id}>
          <CardHeader>
            <CardTitle>{user.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{user.email}</p>
            <Button 
              variant="destructive" 
              onClick={() => deleteUser.mutate(user.id)}
              disabled={deleteUser.isPending}
            >
              {deleteUser.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
```

### 3. Authentication with Built-in Components

```jsx
import React from 'react'
import { 
  LoginForm, 
  AuthProvider, 
  useAuthContext 
} from '@your-org/react-components'

function App() {
  return (
    <AuthProvider>
      <AuthContent />
    </AuthProvider>
  )
}

function AuthContent() {
  const { user, isAuthenticated } = useAuthContext()

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoginForm
          onSuccess={() => {
            console.log('Login successful!')
          }}
          onError={(error) => {
            console.error('Login failed:', error)
          }}
        />
      </div>
    )
  }

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      {/* Your authenticated app content */}
    </div>
  )
}
```

### 4. Theme Management

```jsx
import React from 'react'
import { useTheme, Button } from '@your-org/react-components'

function ThemeToggle() {
  const { theme, setTheme, isDark } = useTheme()

  return (
    <Button
      variant="outline"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? '☀️' : '🌙'} Toggle Theme
    </Button>
  )
}
```

### 5. Toast Notifications

```jsx
import React from 'react'
import { Button, useToast } from '@your-org/react-components'

function NotificationExample() {
  const { toast } = useToast()

  const showToast = () => {
    toast({
      title: 'Success!',
      description: 'Your action was completed successfully.',
    })
  }

  const showErrorToast = () => {
    toast({
      title: 'Error',
      description: 'Something went wrong. Please try again.',
      variant: 'destructive',
    })
  }

  return (
    <div className="space-x-2">
      <Button onClick={showToast}>Show Success Toast</Button>
      <Button variant="destructive" onClick={showErrorToast}>Show Error Toast</Button>
    </div>
  )
}
```

## 🔧 Advanced Configuration

### Custom API Client

```jsx
import { apiClient } from '@your-org/react-components'

// Configure base URL and default headers
const customApiClient = {
  ...apiClient,
  baseURL: process.env.REACT_APP_API_URL,
  defaultHeaders: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
    'Content-Type': 'application/json',
  },
}
```

### Custom Validation Schemas

```jsx
import { z } from '@your-org/react-components'

const customUserSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  age: z.number().min(13).max(120),
  preferences: z.object({
    theme: z.enum(['light', 'dark', 'system']),
    notifications: z.boolean(),
  }),
})

type CustomUser = z.infer<typeof customUserSchema>
```

## 🎨 Customization

### Override Default Styles

```css
/* In your CSS file */
.btn {
  /* Override button styles */
  @apply font-bold rounded-lg;
}

/* Override CSS variables for custom colors */
:root {
  --primary: 220 100% 50%; /* Custom blue */
  --destructive: 0 100% 50%; /* Custom red */
}
```

### Custom Components

```jsx
import { Button, cn } from '@your-org/react-components'

const CustomButton = ({ className, ...props }) => {
  return (
    <Button
      className={cn(
        "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
        className
      )}
      {...props}
    />
  )
}
```

## 📚 Available Components & Hooks

### UI Components
- `Button`, `Input`, `Label`, `Card`, `Badge`
- `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormMessage`
- `Toast`, `ToastProvider`, `ToastViewport`

### Feature Components
- `LoginForm`, `RegisterForm`, `ProfileForm`
- `DashboardLayout`, `StatsCard`, `ChartWidget`

### Hooks
- `useAuth`, `useLogin`, `useSignup`
- `useUsers`, `useCreateUser`, `useUpdateUser`
- `useLocalStorage`, `useDebounce`, `useToggle`
- `useTheme`, `useToast`

### Schemas
- `loginSchema`, `registerSchema`, `userProfileSchema`
- `createPostSchema`, `contactFormSchema`

## 🚨 Troubleshooting

### Common Issues

1. **Tailwind styles not working**: Make sure you've added our package to your `tailwind.config.js` content array.

2. **CSS variables not defined**: Ensure you've added the CSS variables to your main stylesheet.

3. **React Query not working**: Make sure your app is wrapped with `QueryProvider`.

4. **Form validation not working**: Check that you're using `zodResolver` with your form schemas.

### Getting Help

- Check the [GitHub Issues](https://github.com/your-org/react-components/issues)
- Read the [Full Documentation](https://your-org.github.io/react-components)
- Join our [Discord Community](https://discord.gg/your-community)

## 🎉 You're All Set!

You now have a powerful, modern React component library with:
- ✅ Type-safe forms with Zod validation
- ✅ Efficient data fetching with React Query
- ✅ Beautiful, accessible UI components
- ✅ Dark/light theme support
- ✅ Professional folder structure
- ✅ Tree-shaking optimization

Happy coding! 🚀
