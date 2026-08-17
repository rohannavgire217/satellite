# Authentication System - SENTINEL AI

## Overview
The SENTINEL AI platform now includes a complete authentication system with Login, Sign Up, and Google OAuth integration.

## Features

### 1. User Registration (Sign Up)
- **Full Name**: User's complete name
- **Email**: Unique email address for login
- **Password**: Secure password (minimum 8 characters)
- **Organization**: Optional organization/agency name
- **Password Confirmation**: Verify password before account creation
- **Terms & Privacy Policy**: Accept T&C before creating account

### 2. User Login
- **Email & Password**: Standard email/password authentication
- **Show/Hide Password**: Toggle password visibility
- **Remember Me**: Option to stay logged in
- **Forgot Password**: Link to password recovery (future feature)

### 3. Google OAuth Integration
- **Google Sign-In**: One-click authentication with Google
- **Auto-Registration**: Automatically creates account on first Google login
- **Profile Sync**: Pulls name and email from Google account

## Frontend Implementation

### Login Page
**Route**: `/login`
**Location**: `frontend/src/pages/Login.jsx`
**Styling**: `frontend/src/pages/Auth.css`

Features:
- Email and password input fields
- Password visibility toggle
- Error banner for failed login attempts
- Google Sign-In button
- Link to sign up page
- Info cards about platform benefits

### Sign Up Page
**Route**: `/signup`
**Location**: `frontend/src/pages/SignUp.jsx`
**Styling**: `frontend/src/pages/Auth.css`

Features:
- Full name, email, password input fields
- Organization field (optional)
- Password confirmation
- Form validation with helpful error messages
- Terms & Privacy Policy checkbox
- Success screen after account creation
- Link to login page
- Google Sign-Up button

### Authentication Context
**Location**: `frontend/src/context/AuthContext.jsx`

Provides:
- `useAuth()` hook for accessing auth state
- `AuthProvider` wrapper component
- User data management
- Login/Logout functionality
- Authentication persistence (localStorage)

### Protected Routes
**Location**: `frontend/src/components/ProtectedRoute.jsx`

Features:
- Redirects unauthenticated users to `/login`
- Wraps dashboard route
- Prevents access to main app without login

### User Menu in Header
**Location**: `frontend/src/components/Header.jsx` & `Header.css`

Features:
- User avatar with initials
- Display user name and email
- Settings option
- Logout button
- Dropdown menu with smooth animations

## Backend Implementation

### Authentication Endpoints
**Location**: `backend/api/auth.py`

#### 1. **POST /api/auth/signup**
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "organization": "NDRF"
}
```
**Response**:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": "user_1",
    "full_name": "John Doe",
    "email": "john@example.com",
    "organization": "NDRF"
  }
}
```

#### 2. **POST /api/auth/login**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```
**Response**: Same as signup

#### 3. **POST /api/auth/google**
```json
{
  "token": "google_oauth_token_here"
}
```
**Response**: Same as signup

#### 4. **GET /api/auth/user**
Requires authorization header with token
**Response**: User object

## JWT Token Management

### Token Structure
```
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "user_id": "user_1",
  "email": "john@example.com",
  "exp": 1234567890
}

Signature: HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret_key
)
```

### Token Storage
- **Frontend**: Stored in `localStorage` as `token`
- **User Data**: Stored in `localStorage` as `user` (JSON)
- **Expiration**: 30 days from creation

### Token Usage
Include in API requests:
```javascript
const token = localStorage.getItem('token');
fetch('http://localhost:8000/api/events', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## Security Considerations

### Current Implementation (Development)
⚠️ **Note**: This is a mock authentication system for development/prototype purposes.

### Production Security Checklist

1. **Password Security**
   - [ ] Hash passwords using bcrypt (not stored in plain text)
   - [ ] Enforce password strength requirements
   - [ ] Implement password reset/recovery flow
   - [ ] Add password history to prevent reuse

2. **Token Security**
   - [ ] Use strong, random SECRET_KEY
   - [ ] Store SECRET_KEY in environment variables
   - [ ] Rotate keys periodically
   - [ ] Implement token refresh mechanism
   - [ ] Add token blacklisting for logout

3. **HTTPS/TLS**
   - [ ] Enforce HTTPS in production
   - [ ] Use secure cookies (HttpOnly, Secure flags)
   - [ ] Implement HSTS headers

4. **Google OAuth**
   - [ ] Verify Google ID tokens server-side
   - [ ] Store user consent
   - [ ] Implement OAuth state parameter
   - [ ] Handle token refresh from Google

5. **Rate Limiting**
   - [ ] Limit login attempts (max 5 per IP per hour)
   - [ ] Limit signup requests
   - [ ] Add CAPTCHA for repeated failures

6. **Database Security**
   - [ ] Use real database (PostgreSQL, MongoDB)
   - [ ] Implement parameterized queries
   - [ ] Add user role-based access control (RBAC)

7. **Audit & Logging**
   - [ ] Log all authentication attempts
   - [ ] Monitor suspicious activities
   - [ ] Alert on multiple failed logins

## Data Flow Diagram

```
User -> Login Page
         ↓
      Validate Input
         ↓
      Submit to /api/auth/login
         ↓
      Backend: Verify Email & Password
         ↓
      Generate JWT Token
         ↓
      Return Token + User Data
         ↓
      Frontend: Store in localStorage
         ↓
      Update AuthContext
         ↓
      Redirect to Dashboard
         ↓
   Dashboard Loads with User Data
```

## Testing the Authentication

### Manual Testing Steps

1. **Sign Up**
   - Navigate to `http://localhost:5175/signup`
   - Enter full name, email, password
   - Click "Create Account"
   - Should see success message and redirect to dashboard

2. **Login**
   - Navigate to `http://localhost:5175/login`
   - Enter email and password
   - Click "Sign In"
   - Should redirect to dashboard

3. **Logout**
   - Click user menu (top right)
   - Click "Logout"
   - Should redirect to login page
   - Token should be cleared from localStorage

4. **Protected Route**
   - Clear localStorage (remove token)
   - Navigate directly to `http://localhost:5175/`
   - Should redirect to login page

5. **Theme Persistence**
   - Login and toggle theme
   - Logout and login again
   - Theme preference should persist

## Future Enhancements

1. **Multi-Factor Authentication (MFA)**
   - SMS/Email OTP verification
   - Authenticator app support (TOTP)

2. **Social Login Providers**
   - GitHub OAuth
   - Microsoft OAuth
   - Facebook OAuth

3. **User Profile Management**
   - Edit name, email, organization
   - Change password
   - Upload profile picture

4. **Role-Based Access Control**
   - Admin: Full access
   - Analyst: Read-only access
   - Viewer: Limited dashboard access

5. **Organization Management**
   - Invite users to organization
   - User management dashboard
   - Role assignment per organization

6. **Activity Logging**
   - Login/Logout history
   - Action audit trail
   - IP address tracking

7. **Advanced Security**
   - Biometric login (fingerprint, face recognition)
   - Device management (trusted devices)
   - Geographic restriction

## API Documentation

Full API documentation with Swagger UI available at:
```
http://localhost:8000/docs
```

## Troubleshooting

### "Invalid email or password"
- Verify email and password are correct
- Check if account exists (try signing up)
- Browser console may have error details

### "Email already registered"
- Account already exists with that email
- Use login page instead
- Or reset password (future feature)

### Token not working
- Token may have expired (30 days)
- Try logging out and logging back in
- Clear browser localStorage and retry

### Google OAuth not working
- Google integration is a placeholder
- Requires Google Cloud Console setup
- Need OAuth credentials and client ID

## Support & Issues

For issues or questions regarding authentication:
1. Check browser console for error messages
2. Verify backend is running (`http://localhost:8000`)
3. Check network tab in browser dev tools
4. Review backend logs for API errors

---

**Last Updated**: August 17, 2026
**Version**: 1.0.0 (Development)
**Status**: ✅ Ready for Testing
