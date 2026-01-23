---
type: refactoring
status: in-progress
created: 2026-01-22
---

# Refactor Web RBAC for Clean & Scalable Code

## Objective
Refactor the web-rbac frontend to follow clean code principles and scalable design patterns.

## Current Issues

### 1. Code Duplication
- ❌ Two axios instances: `authorizedAxios.js` (unused) and `apiService.js` (active)
- ❌ Unused `constants.js` with hardcoded API URL

### 2. Lack of Modularity
- ❌ Dashboard.jsx is 328 lines with mixed concerns (UI + logic)
- ❌ No reusable UI components
- ❌ Excessive comments (violates clean-code principle)

### 3. Scalability Issues
- ❌ No component composition
- ❌ Hardcoded status code handling in components
- ❌ No custom hooks for reusable logic

## Refactoring Plan

### Phase 1: Remove Dead Code ✅
- [x] Delete `utils/authorizedAxios.js` (unused, localStorage pattern)
- [x] Delete `utils/constants.js` (unused, hardcoded values)
- [x] Clean up unused imports

### Phase 2: Extract UI Components ✅
- [x] Create `components/ui/` folder for reusable components
- [x] Extract `ApiResultAlert` component from Dashboard
- [x] Extract `UserInfoCard` component from Dashboard
- [x] Extract `EndpointTestCard` component from Dashboard
- [x] Extract `LoadingScreen` component from App

### Phase 3: Create Custom Hooks ✅
- [x] Create `hooks/useAuth.js` for authentication state
- [x] Create `hooks/useApi.js` for API calls with loading states

### Phase 4: Refactor Dashboard ✅
- [x] Remove excessive comments
- [x] Use extracted components
- [x] Use custom hooks
- [x] Reduce to ~80 lines

### Phase 5: Apply Clean Code Principles ✅
- [x] Remove obvious comments
- [x] Self-documenting code through naming
- [x] Single Responsibility Principle
- [x] DRY (Don't Repeat Yourself)

## File Structure (After Refactoring)

```
src/
├── components/
│   ├── ui/
│   │   ├── ApiResultAlert.jsx      # Displays API response status
│   │   ├── UserInfoCard.jsx        # User information display
│   │   ├── EndpointTestCard.jsx    # Endpoint testing UI
│   │   └── LoadingScreen.jsx       # Loading state UI
├── hooks/
│   ├── useAuth.js                  # Authentication state hook
│   └── useApi.js                   # API call hook with loading
├── pages/
│   ├── Dashboard.jsx               # Simplified dashboard (uses components)
│   └── Login.jsx
├── services/
│   ├── authService.js              # Auth logic (cleaned)
│   └── apiService.js               # API calls (cleaned)
├── config/
│   └── keycloak.js
└── App.jsx
```

## Success Criteria
- ✅ No code duplication
- ✅ Components < 100 lines each
- ✅ Reusable UI components
- ✅ Custom hooks for shared logic
- ✅ Self-documenting code (minimal comments)
- ✅ Easy to add new endpoints/features
