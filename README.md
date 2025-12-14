# React Advanced Dashboard

## Project Overview

This is a React-based Application Dashboard that demonstrates advanced React concepts including Redux Toolkit for global state management, TanStack Query (React Query) for efficient API data handling, Material UI for professional UI components, and performance optimization techniques such as memoization and lazy loading.

## Features Implemented

### Task 1: Redux Toolkit - Global State Management

- Redux Toolkit store configured with multiple slices:
  - Todo slice for managing todo items
  - Theme slice for managing dark/light theme mode
- Global state management for todo items
- Actions implemented:
  - Add new todo items
  - Update existing todo items
  - Toggle todo completion status
  - Delete todo items
  - Reset all todos
- Theme management:
  - Toggle between light and dark mode
  - Theme state persisted in Redux store
- State accessed using useSelector and useDispatch hooks
- Todo list component demonstrates all CRUD operations

### Task 2: React Query - API State Management

- TanStack Query (React Query) configured and integrated
- Data fetching from public APIs:
  - Users from https://jsonplaceholder.typicode.com/users
  - Posts from https://jsonplaceholder.typicode.com/posts
- useQuery hook implementation with:
  - Loading state display
  - Error state handling
  - Data display in tables
- Search and filter functionality on fetched data
- useMutation hook for:
  - Creating new posts (POST request)
  - Automatic refetch after mutation

### Task 3: UI Development using Material UI (MUI)

- Material UI installed and configured
- Professional Dashboard layout with:
  - AppBar (Navigation bar)
  - Drawer (Sidebar navigation)
  - Grid and Box components for responsive layout
- Data display using:
  - Cards for summary information
  - Tables for list views (Users and Posts)
- Forms created with:
  - TextField components
  - Select/Dropdown components
  - Button components

### Task 4: Performance Optimization

- React.memo used to prevent unnecessary re-renders:
  - TodoItem component memoized
  - UserRow component memoized
  - PostRow component memoized
- useCallback implemented for function props:
  - TodoForm component uses useCallback for submit handler
  - PostsList component uses useCallback for dialog handlers
- useMemo used for expensive calculations:
  - Filtered users list memoized based on search term
  - Filtered posts list memoized based on search term
- Lazy loading and code splitting:
  - React.lazy used for Home, TodoList, UsersList, and PostsList components
  - Suspense component with loading fallback
  - Route-based code splitting implemented

## Technologies Used

- React 18.2.0
- Vite 5.0.8
- Redux Toolkit 2.0.1
- React Redux 9.0.4
- TanStack Query (React Query) 5.17.0
- TanStack React Query DevTools 5.17.0
- Material UI (MUI) 5.15.0
- React Router DOM 6.20.0
- Emotion (CSS-in-JS for MUI)

## Project Structure

```
react-advanced/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Home.jsx
│   │   ├── Todo/
│   │   │   ├── TodoList.jsx
│   │   │   └── TodoForm.jsx
│   │   ├── Users/
│   │   │   └── UsersList.jsx
│   │   └── Posts/
│   │       └── PostsList.jsx
│   ├── store/
│   │   ├── store.js
│   │   └── slices/
│   │       ├── todoSlice.js
│   │       └── themeSlice.js
│   ├── components/
│   │   └── ThemeWrapper.jsx
│   ├── hooks/
│   │   ├── useUsers.js
│   │   └── usePosts.js
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Clone the repository or extract the project files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Running the Project

To start the development server:

```bash
npm run dev
```

The application will be available at http://localhost:5173 (or the port shown in the terminal)

To build for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Usage

### Navigation

The dashboard includes a sidebar navigation with the following pages:
- Dashboard: Overview of features
- Todos: Redux Toolkit state management demo
- Users: React Query data fetching demo
- Posts: React Query with mutations demo

### Todos Page

- Add new todos using the form
- Toggle completion status by clicking the checkbox
- Delete todos using the delete icon
- Reset all todos using the reset button
- All state is managed globally using Redux Toolkit

### Users Page

- View list of users fetched from JSONPlaceholder API
- Search users by name, email, or username
- Pagination with configurable rows per page (5, 10, 25)
- Loading and error states are handled automatically by React Query
- Data is cached and refetched as needed

### Posts Page

- View list of posts fetched from JSONPlaceholder API (100+ items optimized with pagination)
- Search posts by title or body content
- Pagination with configurable rows per page (5, 10, 25, 50)
- Create new posts using the "Add New Post" button
- Form includes User ID selection, Title, and Body fields
- New posts trigger automatic refetch of the posts list

## Optional Bonus Features Implemented

### Redux + React Query Integration
- Both Redux Toolkit and React Query are used together in the same application
- Redux manages UI state (todos, theme) while React Query manages server state (users, posts)

### Pagination
- Table pagination implemented for both Users and Posts tables
- Configurable rows per page options
- Efficient rendering of large datasets (100+ posts optimized with pagination)

### Dark/Light Theme Toggle
- Theme toggle button in the AppBar
- Theme state managed using Redux Toolkit
- Seamless switching between light and dark modes
- Theme persists across navigation

### React Query DevTools
- React Query DevTools integrated for development
- Monitor query states, cache, and mutations
- Accessible in development mode (bottom left corner)

### Large List Optimization
- Posts list contains 100+ items optimized with:
  - Pagination to reduce DOM nodes
  - React.memo for row components
  - useMemo for filtered and paginated data
  - Efficient rendering strategies

## Performance Optimizations Explained

1. **React.memo**: Prevents child components from re-rendering when their props haven't changed
2. **useCallback**: Memoizes function references to prevent unnecessary re-renders of child components
3. **useMemo**: Memoizes expensive calculations like filtered lists and pagination to avoid recalculating on every render
4. **Lazy Loading**: Code splitting reduces initial bundle size by loading components only when needed
5. **Pagination**: Reduces DOM nodes by rendering only visible items, improving performance for large lists

## API Endpoints Used

- GET https://jsonplaceholder.typicode.com/users
- GET https://jsonplaceholder.typicode.com/posts
- POST https://jsonplaceholder.typicode.com/posts

## Additional Features

### Theme Toggle
- Click the theme icon (sun/moon) in the top right corner of the AppBar
- Toggle between light and dark mode
- Theme preference is managed globally using Redux

### React Query DevTools
- In development mode, React Query DevTools appears at the bottom left
- Click to expand and view:
  - Active queries and their states
  - Query cache
  - Mutation history
  - Query invalidation

### Pagination Controls
- Navigate through pages using the pagination controls at the bottom of tables
- Change rows per page using the dropdown
- Pagination works seamlessly with search/filter functionality

## Browser Support

This application works on all modern browsers that support ES6+ features.

## License

This project is created for educational purposes.

