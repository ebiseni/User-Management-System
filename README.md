# User Management Dashboard

AA dark-themed user directory dashboard application built with React, TypeScript, and Redux Toolkit. This application handles user state management asynchronously, integrating data fetching, details viewing, creation, and updating mechanisms smoothly

## Features

- Fetch users from a remote API using Redux Toolkit Async Thunks.
- Display a list of users.
- View detailed user information.
- Add new users.
- Edit existing users.
- Delete users with confirmation.
- Global state management using Redux Toolkit.
- Client-side routing with React Router.
- TypeScript support for type safety.

---

## Tech Stack

- React
- TypeScript
- Redux Toolkit
- React Redux
- React Router DOM
- Vite (assumed from project structure)

---

---

## State Management

### Redux Store

The application uses Redux Toolkit to manage user data globally.

**Store Configuration**

```typescript
export const store = configureStore({
  reducer: {
    users: userReducer,
  },
});
```

### User State

```typescript
interface UserState {
  list: User[];
  loading: boolean;
  error: string | null;
}
```

### Supported Actions

| Action       | Description              |
| ------------ | ------------------------ |
| `fetchUsers` | Fetches users from API   |
| `addUser`    | Adds a new user          |
| `updateUser` | Updates an existing user |
| `deleteUser` | Removes a user           |

---

## API Integration

Users are fetched from:

```text
https://jsonplaceholder.typicode.com/users
```

The fetched data is transformed into a simplified format:

```typescript
{
  id,
  name,
  email,
  address: {
    city
    street
    zip code
  }
}
```

---

## Pages

### User List

**Route**

```text
/users
```

Features:

- Displays all users.
- Loads data from API.
- Provides navigation to:
  - View user details
  - Edit user
  - Delete user
  - Add new user

---

### User Details

**Route**

```text
/users/:id
```

Displays:

- User ID
- Name
- Email
- City

Provides links to:

- Return to user list
- Edit user profile

---

### Add User

**Route**

```text
/add-user
```

Allows users to:

- Enter name
- Enter email
- Enter city
- Create a new user

---

### Edit User

**Route**

```text
/edit-user/:id
```

Features:

- Loads existing user data.
- Pre-fills form fields.
- Saves changes back into Redux state.

---

## Application Flow

1. User visits the application.
2. App redirects to `/users`.
3. Redux checks if users already exist.
4. If not, users are fetched from the API.
5. User list is displayed.
6. Users can:
   - View details
   - Add new users
   - Edit existing users
   - Delete users

7. Redux updates the UI automatically after state changes.

---

## Future Improvements

- Persist data using Local Storage.
- Connect CRUD operations to a real backend API.
- Add pagination.
- Add search and filtering.
- Implement form validation with React Hook Form.
- Add unit and integration tests.
- Improve UI using a component library such as Material UI or Tailwind CSS.
