# 🏗️ Complete Architecture Implementation Guide

## Project Overview

**Smart Resume Builder & Job Application Tracker** is a production-grade React Native application designed to help job seekers manage multiple resumes and track job applications through their entire lifecycle.

### Core Problem Solved
- ✅ Centralized management of multiple resumes
- ✅ Track applications through status pipeline
- ✅ Offline-first operation for remote users
- ✅ Real-time analytics and insights
- ✅ Scalable, maintainable architecture

---

## 🎯 Architecture Principles

### 1. **Offline-First Design**
- All data stored locally in SQLite first
- Pending operations queued for sync
- Works seamlessly without internet
- Auto-sync when connection restored

### 2. **Feature-Based Module Structure**
```
Each module (resumes, applications, dashboard, search) contains:
├── screens/          (UI views for the feature)
├── components/       (Reusable sub-components)
├── hooks/            (Custom React hooks)
├── services/         (Business logic & database)
├── validations/      (Input validation schemas)
├── constants.js      (Feature-specific constants)
└── utils/            (Helper functions)
```

### 3. **Separation of Concerns**
- **Screens**: Only handle navigation and lifecycle
- **Components**: Presentation logic only
- **Services**: Database and business logic
- **Hooks**: State management and side effects
- **Stores**: Zustand for shared state

### 4. **Type Safety Through Validation**
- Yup schemas at entry points
- Validation in forms (frontend)
- Validation in services (backend protection)
- Consistent error messages

### 5. **Performance Optimization**
- Selective subscriptions using Zustand selectors
- Memoization of expensive computations
- Database indexing on frequent queries
- Lazy loading of screens

---

## 📊 State Management Flow

```
User Action
    ↓
Component/Screen
    ↓
Hook (useResumes, useApplications, etc.)
    ↓
Service (resumeStorage, applicationStorage)
    ↓
SQLite Database
    ↓
Zustand Store (Updated via hook)
    ↓
Component Re-render
```

### Example: Creating a Resume

```javascript
// In CreateResumeScreen.js
const onSubmit = async (data) => {
  // 1. Form has already validated with Yup
  await createResume(data);
  // 2. useResumes hook calls resumeStorageService.createResume()
  // 3. Service inserts into SQLite, returns new resume
  // 4. Hook updates Zustand store
  // 5. Store triggers component re-render with new data
  // 6. Navigation navigates back to list
}
```

---

## 🗄️ Database Design

### Normalization Strategy
- **Third Normal Form (3NF)** for data integrity
- Resume (parent) → Education/Experience/Skills (children)
- Application → StatusHistory (audit trail)
- Soft deletes (deleted flag) for data preservation

### Key Design Decisions

1. **UUID for IDs**
   - Universal across offline/online
   - No collision risk
   - Consistent across devices

2. **Timestamps for Sync**
   - `created_at`: Original creation time
   - `updated_at`: Last modification time
   - `synced_at`: Last successful sync
   - `is_synced`: Boolean sync flag

3. **Status History**
   - Full audit trail of changes
   - Enables analytics and reporting
   - Immutable record of transitions

4. **Soft Deletes**
   - Preserve data integrity
   - Enable undo functionality
   - Maintain referential integrity

### Query Patterns

```javascript
// List with filters
SELECT * FROM applications 
WHERE deleted = 0 AND status = ? 
ORDER BY date_applied DESC

// With joins
SELECT a.*, r.title 
FROM applications a 
JOIN resumes r ON a.resume_id = r.id 
WHERE a.deleted = 0

// Aggregation for analytics
SELECT status, COUNT(*) 
FROM applications 
WHERE deleted = 0 
GROUP BY status
```

---

## 🎨 Component Hierarchy

```
App
├── ErrorBoundary
│   └── GestureHandlerRootView
│       └── NavigationContainer
│           └── RootNavigator
│               ├── Tab.Navigator
│               │   ├── DashboardScreen
│               │   ├── ResumesStack
│               │   │   ├── ResumeListScreen
│               │   │   ├── ResumeDetailScreen
│               │   │   ├── CreateResumeScreen
│               │   │   └── EditResumeScreen
│               │   ├── ApplicationsStack
│               │   │   ├── ApplicationsListScreen
│               │   │   └── ApplicationDetailScreen
│               │   └── SearchScreen
```

### Common Component Patterns

```javascript
// Screen Pattern
const MyScreen = ({ navigation, route }) => {
  const { data, isLoading, error } = useCustomHook();
  
  useFocusEffect(React.useCallback(() => {
    loadData();
  }, [loadData]));
  
  if (isLoading) return <LoadingSpinner />;
  
  return (
    <ScreenContainer>
      {/* Content */}
    </ScreenContainer>
  );
};

// Component Pattern
const MyComponent = ({ item, onAction }) => {
  return (
    <Card onPress={() => onAction(item.id)}>
      {/* Content */}
    </Card>
  );
};

// Hook Pattern
const useMyFeature = () => {
  const [state, setState] = useState(null);
  const store = useMyStore();
  
  const loadData = useCallback(async () => {
    // Logic
  }, []);
  
  return { data: store.data, loadData };
};
```

---

## 🔄 Data Flow: Complete Resume CRUD

### CREATE
```
CreateResumeScreen
  ↓ (form submit)
useResumeForm validation
  ↓ (Yup validates)
resumeStorageService.createResume()
  ↓ (UUID generated, timestamps added)
SQLite INSERT
  ↓ (id returned)
useResumes hook
  ↓ (calls store.addResume)
Zustand resumes.store
  ↓ (adds to list)
ResumeListScreen re-renders
  ↓ (new resume appears)
useFocusEffect
  ↓ (reload on focus)
Database + Cache synced
```

### READ (List)
```
ResumeListScreen mounted
  ↓ (useFocusEffect)
useResumes.loadResumes()
  ↓
resumeStorageService.getAllResumes()
  ↓
SQLite SELECT * FROM resumes
  ↓ (map results to objects)
store.setResumes(results)
  ↓ (update Zustand)
Component subscribes
  ↓ (useResumesStore selector)
Re-render with new data
```

### UPDATE
```
EditResumeScreen
  ↓ (form submit)
useResumes.updateResume(id, updates)
  ↓
resumeStorageService.updateResume(id, updates)
  ↓
SQLite UPDATE with new timestamp
  ↓ (set is_synced = 0 for offline)
store.updateResume(id, updates)
  ↓
Re-render with updated data
```

### DELETE
```
ResumeCard
  ↓ (user confirms delete)
useResumes.deleteResume(id)
  ↓
resumeStorageService.deleteResume(id)
  ↓
SQLite UPDATE deleted = 1
  ↓ (soft delete, not hard delete)
store.deleteResume(id)
  ↓ (removes from list)
ResumeListScreen re-renders
  ↓ (resume disappears)
```

---

## 🧩 Hook Architecture

### useResumes Hook Flow
```javascript
useResumes()
├── Manages: resumes, error, isLoading
├── Store: useResumesStore
├── Methods:
│   ├── loadResumes() → getAllResumes()
│   ├── createResume() → createResume()
│   ├── getResumeDetails() → getResumeById()
│   ├── updateResume() → updateResume()
│   ├── deleteResume() → deleteResume()
│   └── searchResumes() → searchResumes()
└── Returns: { resumes, isLoading, error, methods... }
```

### Custom Hook Benefits
- Encapsulates async logic
- Handles loading/error states
- Manages store updates
- Reusable across screens
- Testable in isolation

---

## 🚀 Adding a New Feature

### Step 1: Create Module Structure
```bash
mkdir -p src/modules/newfeature/{screens,components,hooks,services,validations}
touch src/modules/newfeature/constants.js
```

### Step 2: Define Zustand Store
```javascript
// src/store/newfeature.store.js
export const useNewFeatureStore = create((set) => ({
  data: [],
  setData: (data) => set({ data }),
  // ... more state
}));
```

### Step 3: Create Service Layer
```javascript
// src/modules/newfeature/services/newfeatureService.js
export const newfeatureService = {
  getData: async () => { /* ... */ },
  createItem: async (data) => { /* ... */ },
  // ... CRUD operations
};
```

### Step 4: Add Validation Schemas
```javascript
// src/modules/newfeature/validations/validation.js
export const itemSchema = yup.object().shape({
  // ... schema definition
});
```

### Step 5: Create Hooks
```javascript
// src/modules/newfeature/hooks/useNewFeature.js
export const useNewFeature = () => {
  // ... hook logic
};
```

### Step 6: Build Screens & Components
```javascript
// src/modules/newfeature/screens/ListScreen.js
// src/modules/newfeature/components/ItemCard.js
```

### Step 7: Add Navigation
```javascript
// Update RootNavigator.js
const NewFeatureStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="List" component={ListScreen} />
      {/* ... more screens */}
    </Stack.Navigator>
  );
};

// Add to Tab.Navigator
<Tab.Screen name="NewFeature" component={NewFeatureStack} />
```

---

## 🔌 Integration Points

### With Backend API
```javascript
// Future: API integration in services
const response = await apiClient.post('/resumes', resumeData);
if (response.ok) {
  // Save locally first
  await saveToLocalDB(response.data);
  // Then update store
  store.addResume(response.data);
}
```

### With Authentication
```javascript
// Future: Auth context
const { user, token } = useAuth();
const resumeData = {
  ...data,
  userId: user.id, // Add user context
};
```

### With Cloud Sync
```javascript
// Future: Sync service
const sync = useSync();
await sync.push(); // Push pending operations
await sync.pull(); // Pull remote changes
```

---

## 🧪 Testing Strategy

### Unit Tests
```javascript
// Test utilities
import { dateUtils } from '../src/utils/dateUtils';
test('formatDate returns correct format', () => {
  expect(dateUtils.formatDate('2024-01-01')).toBe('Jan 01, 2024');
});
```

### Component Tests
```javascript
// Test components with mocks
test('Button renders with text', () => {
  const { getByText } = render(<Button text="Click me" />);
  expect(getByText('Click me')).toBeTruthy();
});
```

### Integration Tests
```javascript
// Test screens with navigation
test('Navigation works between screens', () => {
  const navigation = {
    navigate: jest.fn(),
  };
  render(<ResumeListScreen navigation={navigation} />);
  // Test navigation calls
});
```

### E2E Tests
```javascript
// Full user journeys
test('User can create and view resume', async () => {
  // Navigate to create
  // Fill form
  // Submit
  // Verify in list
  // Open detail
  // Verify data
});
```

---

## 🔐 Security Considerations

### Data Encryption
- [ ] Encrypt sensitive data in SQLite
- [ ] Use secure storage for tokens
- [ ] HTTPS only for API calls

### Input Validation
- ✅ Yup schemas validate all inputs
- ✅ Sanitize strings to prevent injection
- ✅ Validate types and ranges

### Error Handling
- ✅ Never expose stack traces to users
- ✅ Log errors securely
- ✅ Generic error messages for security

### User Privacy
- ✅ Soft deletes preserve user data
- ✅ No tracking without consent
- ✅ Secure API key management

---

## 📈 Performance Tips

### Database
- Use indexes on frequently queried columns
- Batch operations when possible
- Pagination for large datasets
- Use LIMIT and OFFSET for queries

### React Native
- Use FlatList for long lists
- Memoize expensive computations
- Remove unused dependencies
- Profile with DevTools

### State Management
- Use Zustand selectors to minimize re-renders
- Separate stores by feature
- Avoid derived state when possible

### Network
- Compress data in sync
- Batch API requests
- Cache responses appropriately
- Implement proper retries

---

## 🚨 Common Pitfalls & Solutions

| Pitfall | Problem | Solution |
|---------|---------|----------|
| Over-fetching | Loading all data at once | Use pagination and filtering |
| Infinite loops | Dependency array issues | Review useEffect dependencies |
| Memory leaks | Not cleaning up subscriptions | Use useCallback, unsubscribe properly |
| Stale data | Outdated cache | Implement cache invalidation |
| Race conditions | Async operations ordering | Use useAsync pattern, queue operations |
| Large bundles | Slow app startup | Lazy load screens, code splitting |
| Hard-coded values | Not maintainable | Use constants and configuration |

---

## 📚 File Organization Checklist

When creating new files, ensure:
- [ ] Descriptive file name (PascalCase for components)
- [ ] File header comment with purpose
- [ ] Proper import organization
- [ ] Exported functions/components at bottom
- [ ] No dead code or console.logs
- [ ] Error handling for async operations
- [ ] Proper prop validation
- [ ] TypeScript comments where needed

---

## 🎓 Learning Resources

### In This Codebase
- **UI Patterns**: See `src/components/common/` for reusable components
- **Hook Patterns**: See `src/modules/*/hooks/` for state patterns
- **Service Patterns**: See `src/modules/*/services/` for CRUD operations
- **Navigation**: See `src/navigation/RootNavigator.js` for routing

### External Resources
- React Native Best Practices: https://reactnative.dev/
- Zustand Patterns: https://github.com/pmndrs/zustand
- Database Design: https://en.wikipedia.org/wiki/Database_normalization
- Offline-First Architecture: https://offlinefirst.org/

---

## 🤝 Contributing Guidelines

### Code Style
- Follow existing patterns in codebase
- Use consistent naming conventions
- Add comments for complex logic
- Keep functions small and focused

### Review Checklist
- [ ] Code follows conventions
- [ ] No console.logs in production code
- [ ] Error handling is comprehensive
- [ ] Performance is acceptable
- [ ] Tests pass (when applicable)
- [ ] Documentation is updated

### Pull Request Process
1. Create feature branch from main
2. Implement feature following patterns
3. Add comments and documentation
4. Test thoroughly
5. Create pull request with description
6. Address review feedback
7. Merge after approval

---

## 🎯 Success Metrics

### Code Quality
- [ ] < 5% code duplication
- [ ] Average function length < 30 lines
- [ ] 80%+ test coverage
- [ ] Zero critical security issues

### Performance
- [ ] App startup < 3 seconds
- [ ] Scroll FPS > 55 (smooth)
- [ ] Database queries < 500ms
- [ ] Memory usage < 200MB

### User Experience
- [ ] 95%+ successful operations
- [ ] < 1% crash rate
- [ ] Average session > 10 minutes
- [ ] High user retention

---

**Last Updated**: May 7, 2026
**Document Version**: 1.0
**Status**: Active
