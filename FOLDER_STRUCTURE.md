# Complete Folder Structure

This document outlines the complete folder structure for the React Components NPM package, designed for large-scale applications.

## 📁 Root Structure

```
react-components-library/
├── src/                         # Source code
├── dist/                        # Built output (generated)
├── docs/                        # Documentation
├── examples/                    # Usage examples
├── tests/                       # Test files
├── .github/                     # GitHub workflows
├── package.json                 # Package configuration
├── rollup.config.js            # Build configuration
├── tsconfig.json               # TypeScript configuration
├── babel.config.js             # Babel configuration
├── .eslintrc.js                # ESLint configuration
├── .gitignore                  # Git ignore rules
├── README.md                   # Package documentation
└── FOLDER_STRUCTURE.md         # This file
```

## 📂 Detailed Source Structure

### Main Entry Point
```
src/
└── index.jsx                   # Central export hub for entire package
```

### Features (Domain-Driven)
```
src/features/                   # Domain-specific features
├── auth/                       # Authentication & authorization
│   ├── components/             # Auth-specific components
│   │   ├── LoginForm.jsx
│   │   ├── SignupForm.jsx
│   │   ├── ForgotPasswordForm.jsx
│   │   ├── AuthLayout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── SocialLogin.jsx
│   ├── hooks/                  # Auth-specific hooks
│   │   ├── useAuth.js
│   │   ├── useLogin.js
│   │   ├── useSignup.js
│   │   ├── useLogout.js
│   │   └── usePermissions.js
│   ├── context/                # Auth context providers
│   │   ├── AuthContext.jsx
│   │   └── PermissionContext.jsx
│   ├── utils/                  # Auth utilities
│   │   ├── authHelpers.js
│   │   ├── validation.js
│   │   ├── tokenUtils.js
│   │   └── permissionUtils.js
│   ├── types/                  # Auth TypeScript types
│   │   ├── auth.types.js
│   │   └── permission.types.js
│   ├── constants/              # Auth constants
│   │   ├── authConstants.js
│   │   └── permissionConstants.js
│   └── index.js                # Auth feature exports
├── dashboard/                  # Dashboard & analytics
│   ├── components/
│   │   ├── DashboardLayout.jsx
│   │   ├── StatsCard.jsx
│   │   ├── ChartWidget.jsx
│   │   ├── ActivityFeed.jsx
│   │   ├── MetricCard.jsx
│   │   └── DashboardGrid.jsx
│   ├── hooks/
│   │   ├── useDashboard.js
│   │   ├── useStats.js
│   │   ├── useChartData.js
│   │   └── useRealTimeData.js
│   ├── context/
│   │   └── DashboardContext.jsx
│   ├── utils/
│   │   ├── dashboardHelpers.js
│   │   ├── chartUtils.js
│   │   └── dataTransformers.js
│   ├── types/
│   │   └── dashboard.types.js
│   ├── constants/
│   │   └── dashboardConstants.js
│   └── index.js
├── profile/                    # User profile management
│   ├── components/
│   │   ├── ProfileCard.jsx
│   │   ├── ProfileForm.jsx
│   │   ├── AvatarUpload.jsx
│   │   ├── ProfileSettings.jsx
│   │   └── ProfileTabs.jsx
│   ├── hooks/
│   │   ├── useProfile.js
│   │   ├── useProfileUpdate.js
│   │   └── useAvatarUpload.js
│   ├── context/
│   │   └── ProfileContext.jsx
│   ├── utils/
│   │   ├── profileHelpers.js
│   │   └── imageUtils.js
│   ├── types/
│   │   └── profile.types.js
│   ├── constants/
│   │   └── profileConstants.js
│   └── index.js
├── settings/                   # Application settings
│   ├── components/
│   │   ├── SettingsLayout.jsx
│   │   ├── GeneralSettings.jsx
│   │   ├── SecuritySettings.jsx
│   │   ├── NotificationSettings.jsx
│   │   └── PreferenceSettings.jsx
│   ├── hooks/
│   │   ├── useSettings.js
│   │   └── usePreferences.js
│   ├── context/
│   │   └── SettingsContext.jsx
│   ├── utils/
│   │   └── settingsHelpers.js
│   ├── types/
│   │   └── settings.types.js
│   ├── constants/
│   │   └── settingsConstants.js
│   └── index.js
└── notifications/              # Notification system
    ├── components/
    │   ├── NotificationCenter.jsx
    │   ├── NotificationItem.jsx
    │   ├── ToastContainer.jsx
    │   └── AlertBanner.jsx
    ├── hooks/
    │   ├── useNotifications.js
    │   └── useToast.js
    ├── context/
    │   └── NotificationContext.jsx
    ├── utils/
    │   └── notificationHelpers.js
    ├── types/
    │   └── notification.types.js
    ├── constants/
    │   └── notificationConstants.js
    └── index.js
```

### Shared Components
```
src/components/                 # Reusable UI components
├── ui/                         # Basic UI elements
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── Button.test.jsx
│   │   └── index.js
│   ├── Input/
│   │   ├── Input.jsx
│   │   ├── Input.css
│   │   ├── Input.test.jsx
│   │   └── index.js
│   ├── Modal/
│   │   ├── Modal.jsx
│   │   ├── Modal.css
│   │   └── index.js
│   ├── Card/
│   ├── Badge/
│   ├── Avatar/
│   ├── Spinner/
│   ├── Tooltip/
│   ├── Dropdown/
│   ├── Tabs/
│   ├── Accordion/
│   ├── Switch/
│   ├── Checkbox/
│   ├── Radio/
│   ├── Slider/
│   ├── Progress/
│   └── index.js
├── layout/                     # Layout components
│   ├── Container/
│   ├── Grid/
│   ├── Flex/
│   ├── Stack/
│   ├── Sidebar/
│   ├── Header/
│   ├── Footer/
│   └── index.js
├── forms/                      # Form components
│   ├── FormField/
│   ├── FormGroup/
│   ├── FormValidation/
│   ├── DatePicker/
│   ├── TimePicker/
│   ├── Select/
│   ├── MultiSelect/
│   ├── FileUpload/
│   └── index.js
├── data-display/               # Data presentation
│   ├── Table/
│   ├── DataGrid/
│   ├── List/
│   ├── Timeline/
│   ├── Calendar/
│   ├── Chart/
│   └── index.js
├── feedback/                   # User feedback
│   ├── Alert/
│   ├── Toast/
│   ├── Snackbar/
│   ├── Loading/
│   ├── EmptyState/
│   ├── ErrorBoundary/
│   └── index.js
├── navigation/                 # Navigation components
│   ├── Navbar/
│   ├── Breadcrumb/
│   ├── Pagination/
│   ├── Stepper/
│   └── index.js
├── media/                      # Media components
│   ├── Image/
│   ├── Video/
│   ├── Audio/
│   ├── Gallery/
│   └── index.js
└── index.js
```

### Shared Hooks
```
src/hooks/                      # Custom React hooks
├── useLocalStorage.js          # Local storage management
├── useSessionStorage.js        # Session storage management
├── useDebounce.js             # Debounced values
├── useThrottle.js             # Throttled functions
├── usePrevious.js             # Previous values
├── useToggle.js               # Boolean state toggle
├── useCounter.js              # Counter with increment/decrement
├── useClipboard.js            # Clipboard operations
├── useOnClickOutside.js       # Click outside detection
├── useKeyPress.js             # Keyboard event handling
├── useWindowSize.js           # Window dimensions
├── useMediaQuery.js           # CSS media queries
├── useFetch.js                # HTTP requests
├── useAsync.js                # Async operations
├── useIntersectionObserver.js # Element visibility
├── useScrollPosition.js       # Scroll position tracking
├── useGeolocation.js          # Geolocation API
├── useNetworkStatus.js        # Network connectivity
├── usePermissions.js          # Browser permissions
├── useIdle.js                 # User idle detection
└── index.js
```

### Shared Contexts
```
src/contexts/                   # React context providers
├── ThemeContext.jsx           # Theme management
├── NotificationContext.jsx    # Global notifications
├── ModalContext.jsx           # Modal management
├── LoadingContext.jsx         # Global loading states
├── ErrorContext.jsx           # Error handling
└── index.js
```

### Utilities
```
src/utils/                      # Helper functions
├── string.js                  # String manipulation
├── date.js                    # Date formatting/parsing
├── array.js                   # Array utilities
├── object.js                  # Object manipulation
├── validation.js              # Form validation
├── format.js                  # Data formatting
├── api.js                     # API utilities
├── dom.js                     # DOM manipulation
├── math.js                    # Mathematical functions
├── color.js                   # Color utilities
├── storage.js                 # Storage utilities
├── url.js                     # URL utilities
├── device.js                  # Device detection
├── browser.js                 # Browser utilities
└── index.js
```

### Type Definitions
```
src/types/                      # TypeScript definitions
├── common.types.js            # Common types
├── component.types.js         # Component prop types
├── api.types.js               # API response types
├── user.types.js              # User-related types
├── theme.types.js             # Theme types
├── event.types.js             # Event types
└── index.js
```

### Constants
```
src/constants/                  # Application constants
├── ui.js                      # UI-related constants
├── api.js                     # API endpoints/config
├── theme.js                   # Theme constants
├── validation.js              # Validation rules
├── routes.js                  # Route constants
├── storage.js                 # Storage keys
└── index.js
```

### Styles
```
src/styles/                     # Styling definitions
├── theme.js                   # Theme configuration
├── tokens.js                  # Design tokens
├── mixins.js                  # CSS mixins
├── utilities.js               # Utility classes
├── globals.css                # Global styles
├── reset.css                  # CSS reset
├── variables.css              # CSS variables
└── index.js
```

## 🎯 Naming Conventions

### Files
- **Components**: PascalCase (e.g., `LoginForm.jsx`)
- **Hooks**: camelCase starting with 'use' (e.g., `useAuth.js`)
- **Utilities**: camelCase (e.g., `validation.js`)
- **Constants**: camelCase (e.g., `apiConstants.js`)
- **Types**: camelCase with .types suffix (e.g., `user.types.js`)

### Folders
- **Features**: kebab-case (e.g., `user-management`)
- **Components**: kebab-case (e.g., `data-display`)
- **General**: camelCase (e.g., `utils`, `hooks`)

### Exports
- **Default exports**: Component name matches file name
- **Named exports**: Descriptive and consistent
- **Index files**: Re-export pattern for clean imports

## 🔄 Import Patterns

### Good Import Examples
```jsx
// Feature-specific imports
import { LoginForm, useAuth } from '@pkg/features/auth';

// Component imports
import { Button, Input } from '@pkg/components/ui';

// Hook imports
import { useLocalStorage, useDebounce } from '@pkg/hooks';

// Utility imports
import { validateEmail, formatDate } from '@pkg/utils';
```

### Tree-Shaking Friendly
```jsx
// ✅ Good - specific imports
import { Button } from '@pkg/components/ui/Button';

// ❌ Avoid - imports everything
import * as UI from '@pkg/components/ui';
```

This structure ensures:
- **Scalability**: Easy to add new features without restructuring
- **Maintainability**: Clear separation of concerns
- **Reusability**: Shared components and utilities
- **Tree-shaking**: Optimized bundle sizes
- **Developer Experience**: Intuitive organization and imports
