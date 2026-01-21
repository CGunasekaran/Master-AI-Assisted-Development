import { CodingStandard } from "@/types";

export const codingStandards: CodingStandard[] = [
  {
    id: "cs-1",
    title: "TypeScript Strict Mode",
    description: "Always use TypeScript strict mode for type safety",
    rule: 'Enable strict mode in tsconfig.json and avoid using "any" type',
    goodExample: `interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

function getUser(id: string): User | null {
  const user = fetchUserFromDB(id);
  if (!user) {
    return null;
  }
  return user;
}

// Using type guard
function isAdmin(user: User): user is User & { role: 'admin' } {
  return user.role === 'admin';
}`,
    badExample: `function getUser(id: any): any {
  const user = fetchUserFromDB(id);
  return user;
}

// No type checking
function isAdmin(user) {
  return user.role === 'admin';
}`,
    aiPromptTip:
      'Add to your prompt: "Use TypeScript with strict typing, avoid any type, define explicit interfaces"',
  },
  {
    id: "cs-2",
    title: "Component File Structure",
    description: "Follow consistent component organization",
    rule: "One component per file, co-locate types and styles, use named exports",
    goodExample: `// components/UserProfile.tsx
import { FC } from 'react';
import { Card } from './Card';

interface UserProfileProps {
  name: string;
  email: string;
  avatarUrl?: string;
}

export const UserProfile: FC<UserProfileProps> = ({ 
  name, 
  email, 
  avatarUrl 
}) => {
  return (
    <Card className="user-profile">
      {avatarUrl && <img src={avatarUrl} alt={name} />}
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">{email}</p>
    </Card>
  );
};`,
    badExample: `// components.tsx - multiple components in one file
export const UserProfile = (props) => {
  return <div>{props.name}</div>
}

export const UserSettings = (props) => {
  return <div>{props.settings}</div>
}

export const UserList = (props) => {
  return <div>{props.users.map(u => <div>{u}</div>)}</div>
}`,
    aiPromptTip:
      'Specify: "Create a separate component file with TypeScript interface for props, one component per file"',
  },
  {
    id: "cs-3",
    title: "Error Handling",
    description: "Implement comprehensive error handling",
    rule: "Use try-catch blocks, provide meaningful error messages, log errors appropriately",
    goodExample: `async function fetchUserData(id: string): Promise<User> {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(\`User with ID \${id} not found\`);
      }
      throw new Error(\`Failed to fetch user: \${response.statusText}\`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching user data:', error);
    
    if (error instanceof Error) {
      throw new Error(\`Unable to load user: \${error.message}\`);
    }
    
    throw new Error('An unexpected error occurred while loading user data');
  }
}`,
    badExample: `async function fetchUserData(id) {
  const response = await fetch('/api/users/' + id);
  const data = await response.json();
  return data;
}

// Or catching but ignoring
async function fetchUserData(id) {
  try {
    const response = await fetch('/api/users/' + id);
    return await response.json();
  } catch (e) {
    // Silent failure
  }
}`,
    aiPromptTip:
      'Include: "Add comprehensive error handling with try-catch, specific error messages, and proper error logging"',
  },
  {
    id: "cs-4",
    title: "Naming Conventions",
    description: "Use clear, descriptive names following conventions",
    rule: "PascalCase for components/classes, camelCase for functions/variables, UPPER_CASE for constants",
    goodExample: `// Constants
const MAX_RETRY_ATTEMPTS = 3;
const API_BASE_URL = 'https://api.example.com';

// Interface
interface UserData {
  firstName: string;
  lastName: string;
  emailAddress: string;
}

// Component
export const UserDashboard: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  
  const handleUserLogin = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const response = await authenticateUser(credentials);
      setUserData(response.data);
    } catch (error) {
      handleAuthenticationError(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return <div>Dashboard Content</div>;
};`,
    badExample: `const max_retry = 3;
const apiURL = 'https://api.example.com';

export const user_dashboard = () => {
  const [loading, setloading] = useState(false);
  const [data, setdata] = useState(null);
  
  const Login = async (creds) => {
    setloading(true);
    const resp = await auth(creds);
    setdata(resp);
    setloading(false);
  };
  
  return <div>Dashboard</div>;
};`,
    aiPromptTip:
      'Specify: "Follow TypeScript naming conventions: PascalCase for components, camelCase for functions/variables, UPPER_SNAKE_CASE for constants"',
  },
  {
    id: "cs-5",
    title: "Async/Await Pattern",
    description: "Use async/await consistently for asynchronous operations",
    rule: "Prefer async/await over .then() chains, always handle errors",
    goodExample: `async function processUserOrder(orderId: string): Promise<OrderResult> {
  try {
    const order = await fetchOrder(orderId);
    const validation = await validateOrder(order);
    
    if (!validation.isValid) {
      throw new Error(\`Invalid order: \${validation.errors.join(', ')}\`);
    }
    
    const payment = await processPayment(order);
    const shipment = await createShipment(order, payment);
    
    await sendConfirmationEmail(order.customerEmail, shipment);
    
    return {
      success: true,
      orderId: order.id,
      trackingNumber: shipment.trackingNumber
    };
  } catch (error) {
    logger.error('Order processing failed:', error);
    throw error;
  }
}`,
    badExample: `function processUserOrder(orderId) {
  return fetchOrder(orderId)
    .then(order => validateOrder(order))
    .then(validation => {
      if (validation.isValid) {
        return processPayment(order);
      }
    })
    .then(payment => createShipment(order, payment))
    .then(shipment => sendConfirmationEmail(order.email, shipment))
    .catch(error => console.log(error));
}`,
    aiPromptTip:
      'Specify: "Use async/await pattern with proper error handling, avoid promise chains"',
  },
  {
    id: "cs-6",
    title: "Component Props Destructuring",
    description: "Destructure props in function parameters for clarity",
    rule: "Destructure props in the function signature, provide default values when appropriate",
    goodExample: `interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
}

export const Button: FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'primary',
  disabled = false,
  loading = false
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={\`btn btn-\${variant}\`}
    >
      {loading ? 'Loading...' : label}
    </button>
  );
};`,
    badExample: `export const Button = (props) => {
  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      className={\`btn btn-\${props.variant || 'primary'}\`}
    >
      {props.loading ? 'Loading...' : props.label}
    </button>
  );
};`,
    aiPromptTip:
      'Specify: "Destructure props in function parameters, provide default values, use TypeScript interface for props"',
  },
  {
    id: "cs-7",
    title: "Import Organization",
    description: "Organize imports in a consistent, readable manner",
    rule: "Group imports: external libraries, internal modules, types, styles. Sort alphabetically within groups.",
    goodExample: `// External libraries
import { FC, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';

// Internal components
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Modal } from '@/components/Modal';

// Utilities and hooks
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/lib/utils';

// Types
import type { User, UserRole } from '@/types';

// Styles
import styles from './Dashboard.module.css';`,
    badExample: `import styles from './Dashboard.module.css';
import { Button } from '@/components/Button';
import { FC, useState } from 'react';
import type { User } from '@/types';
import { formatDate } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { Modal } from '@/components/Modal';
import type { UserRole } from '@/types';
import { Card } from '@/components/Card';
import { useAuth } from '@/hooks/useAuth';
import clsx from 'clsx';`,
    aiPromptTip:
      'Specify: "Organize imports in groups: external libraries first, then internal modules, then types, sort alphabetically"',
  },
  {
    id: "cs-8",
    title: "Custom Hooks Pattern",
    description: "Create reusable custom hooks for shared logic",
    rule: 'Extract reusable logic into custom hooks, prefix with "use", return objects for multiple values',
    goodExample: `// hooks/useUserData.ts
import { useState, useEffect } from 'react';

interface UseUserDataReturn {
  user: User | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useUserData(userId: string): UseUserDataReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(\`/api/users/\${userId}\`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }
      
      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [userId]);

  return { user, loading, error, refetch: fetchUser };
}`,
    badExample: `// Inline logic repeated across components
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('/api/users/' + userId)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);
  
  return loading ? <div>Loading...</div> : <div>{user.name}</div>;
}`,
    aiPromptTip:
      'Specify: "Create a custom hook prefixed with use, include loading and error states, return an object with all values"',
  },
];
