# UI/UX Design Board & QA Rules - SENTINEL AI

## UI/UX Design Principles

### 1. **Visual Hierarchy**
- Primary actions: Larger, high contrast
- Secondary actions: Medium size, lower contrast
- Tertiary actions: Small, subtle styling
- **Implementation**: Use CSS variables for consistent sizing and colors

### 2. **Accessibility (WCAG 2.1 AA)**
- Color contrast ratio: Minimum 4.5:1 for text
- Font size: Minimum 14px for body text
- Focus states: Visible keyboard navigation
- Alt text: Descriptive alt attributes for images
- Screen reader support: Semantic HTML

### 3. **Responsive Design**
- Mobile-first approach (320px+)
- Tablet optimization (768px+)
- Desktop optimization (1024px+)
- Landscape mode support

### 4. **Performance Metrics**
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s

### 5. **User Experience**
- Consistent spacing: 8px grid system
- Micro-interactions: Smooth transitions and animations
- Loading states: Skeleton screens and progress indicators
- Error handling: Clear error messages with solutions
- Feedback: Toast notifications for user actions

## Component Design Specifications

### Header Component
| Property | Value |
|----------|-------|
| Height | 70px |
| Background | Glass morphism with blur |
| Logo Size | 28px |
| Button Size | 24-32px |
| Spacing | 16px padding |
| Color Scheme | Accent primary for highlights |

### Sidebar Components
| Property | Value |
|----------|-------|
| Width | 320px (resizable) |
| Background | Secondary with glass effect |
| Item Height | 48px minimum |
| Gap Between Items | 12px |
| Scroll Behavior | Auto-hide scrollbar |
| Dark Mode | Darker secondary bg |

### Map Viewer
| Property | Value |
|----------|-------|
| Min Zoom | 5 |
| Max Zoom | 18 |
| Default Center | India coordinates [20.5937, 78.9629] |
| Animation Duration | 300ms |
| Marker Popup | 200px max width |

### Status Badges
| Severity | Color | Background |
|----------|-------|------------|
| Critical | #ef4444 | rgba(239, 68, 68, 0.2) |
| High | #ff6b35 | rgba(255, 107, 53, 0.2) |
| Medium | #38bdf8 | rgba(56, 189, 248, 0.2) |
| Low | #06d6a0 | rgba(6, 214, 160, 0.2) |

### Theme Colors

#### Dark Mode (Default)
```css
--bg-primary: #0a0e1a
--bg-secondary: #111827
--text-primary: #f1f5f9
--accent-primary: #06d6a0
```

#### Light Mode
```css
--bg-primary: #f8fafc
--bg-secondary: #f1f5f9
--text-primary: #1e293b
--accent-primary: #10b981
```

## Animation & Transitions

### Component Animations
- Fade In: 300ms ease-in-out
- Slide Up: 400ms cubic-bezier(0.4, 0, 0.2, 1)
- Scale In: 250ms ease-out
- Rotation: 200ms linear (for spinners)

### Hover Effects
- Button: 0.3s border-color transition
- Icon: 0.2s transform scale(1.1)
- Card: 0.3s box-shadow + transform

### Loading Animation
- Pulse effect: 2s infinite animation
- Spinner: Continuous rotation at 2 rotations/second
- Skeleton: Shimmer effect from left to right

## QA Testing Rules

### Functional Testing Checklist

#### 1. **Event Management**
- [ ] Load events from backend successfully
- [ ] Display fallback data when backend is unavailable
- [ ] Select event updates all related data
- [ ] Event details update correctly on selection

#### 2. **Map Viewer**
- [ ] Map initializes with correct center coordinates
- [ ] GeoJSON features render correctly
- [ ] Markers appear for priority zones
- [ ] Click on marker shows popup with correct data
- [ ] Zoom in/out works smoothly
- [ ] Pan functionality works on touch and mouse

#### 3. **Priority List**
- [ ] Zones sorted by risk score (high to low)
- [ ] Click on zone updates map center
- [ ] Zone selection highlights in list
- [ ] Risk score colors match severity levels
- [ ] Recommended actions display correctly

#### 4. **Impact Analysis**
- [ ] All impact metrics display correctly
- [ ] Numbers format with proper separators (1,000+)
- [ ] Units display correctly (sqkm, people, etc.)
- [ ] Severity indicator updates with data

#### 5. **Timeline Slider**
- [ ] Slider handles drag events correctly
- [ ] Timeline data updates on slider change
- [ ] Date labels display correctly
- [ ] Severity badges update for each timeline point
- [ ] Evolution trend text displays accurate information

### Performance Testing Checklist

#### Load Time Tests
- [ ] Initial page load: < 3 seconds
- [ ] Map rendering: < 500ms
- [ ] API response time: < 1 second (backend)
- [ ] Component re-render: < 100ms

#### Memory Usage
- [ ] No memory leaks after 10 minutes of interaction
- [ ] Smooth scrolling on sidebar (60 FPS)
- [ ] Map pan/zoom smooth at 60 FPS

#### Network Tests
- [ ] API calls include proper error handling
- [ ] Fallback data displays when offline
- [ ] Retry logic for failed requests (max 3 retries)
- [ ] Timeout handling (30 second timeout)

### Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Required |
| Firefox | Latest | ✅ Required |
| Safari | Latest | ✅ Required |
| Edge | Latest | ✅ Required |
| Mobile Chrome | Latest | ⚠️ Priority |
| Mobile Safari | Latest | ⚠️ Priority |

### Accessibility Testing Checklist

#### Keyboard Navigation
- [ ] Tab navigation works through all interactive elements
- [ ] Shift+Tab reverse navigation works
- [ ] Enter/Space activates buttons
- [ ] Escape closes modals/dropdowns
- [ ] Arrow keys work in dropdowns and sliders

#### Screen Reader
- [ ] Page structure logical and semantic
- [ ] Images have descriptive alt text
- [ ] Form labels associated with inputs
- [ ] Dynamic content updates announced
- [ ] Links have descriptive text (not "click here")

#### Color & Contrast
- [ ] Text contrast ratio: ≥ 4.5:1 for normal text
- [ ] Component contrast ratio: ≥ 3:1
- [ ] Information not conveyed by color alone
- [ ] Light and dark mode both tested

#### Motion & Animation
- [ ] Animations respect `prefers-reduced-motion`
- [ ] No auto-playing videos/animations
- [ ] Animations don't cause seizures (no flashing 3+ Hz)

### Responsive Design Testing

#### Mobile (320px - 767px)
- [ ] Content fits without horizontal scroll
- [ ] Touch targets: minimum 48x48 pixels
- [ ] Sidebar should stack or collapse
- [ ] Map controls visible and touch-friendly
- [ ] Font size readable without zoom

#### Tablet (768px - 1023px)
- [ ] Split-screen layout works
- [ ] Sidebar visible but optimized
- [ ] Map takes adequate space
- [ ] Touch and mouse input work

#### Desktop (1024px+)
- [ ] Full layout displays correctly
- [ ] Sidebar width optimal (320px)
- [ ] Map viewer takes full center space
- [ ] All panels visible without scrolling

### Theme Testing

#### Dark Mode
- [ ] All text readable (contrast ratio checked)
- [ ] All components styled correctly
- [ ] Images look good with dark background
- [ ] Badges and highlights visible
- [ ] Persistent across page reload

#### Light Mode
- [ ] All text readable
- [ ] Glassmorphism effect visible
- [ ] Shadows appropriate for light background
- [ ] All badge colors readable
- [ ] No color wash-out

### Error Handling & Edge Cases

#### API Errors
- [ ] 404: Display "Event not found" message
- [ ] 500: Display "Server error" with fallback data
- [ ] Network timeout: Show retry button
- [ ] CORS error: Display helpful message

#### Data Edge Cases
- [ ] Empty events list: Show "No events available"
- [ ] Missing impact data: Show placeholder
- [ ] No priority zones: Show "No priority zones"
- [ ] Very large numbers: Format with commas
- [ ] Special characters in names: Escape properly

#### UI Edge Cases
- [ ] Very long event names: Text wrapping/truncation
- [ ] Rapid clicking: Debounce actions
- [ ] Rapid theme switching: No visual glitches
- [ ] Simultaneous API calls: Handle race conditions
- [ ] Memory pressure: Graceful degradation

### Regression Testing Checklist

**Before Each Deploy:**
- [ ] All functional tests pass
- [ ] Performance metrics within targets
- [ ] No console errors/warnings
- [ ] No visual regressions (screenshot comparison)
- [ ] Cross-browser testing completed
- [ ] Mobile responsiveness verified
- [ ] Accessibility audit passed

### Security Testing

- [ ] No sensitive data in console logs
- [ ] API keys not exposed in frontend code
- [ ] CORS headers properly configured
- [ ] Input sanitization prevents XSS
- [ ] No hardcoded credentials
- [ ] HTTPS enforced in production

### Deployment QA

- [ ] Build process completes without errors
- [ ] Environment variables configured correctly
- [ ] Backend API accessible from frontend
- [ ] Database connections working
- [ ] Monitoring/logging systems active
- [ ] Rollback plan tested

## Test Coverage Goals

- **Unit Tests**: 80% coverage
- **Integration Tests**: 70% coverage
- **E2E Tests**: Critical user journeys (100%)
- **Manual Testing**: Risk-based sampling

## Defect Severity Levels

| Level | Impact | Resolution Time |
|-------|--------|-----------------|
| Critical | Feature unusable, data loss | 4 hours |
| High | Major feature broken | 24 hours |
| Medium | Feature partially broken | 72 hours |
| Low | Cosmetic/minor issues | 1 week |

## Sign-off Criteria

✅ All automated tests passing
✅ Manual testing completed
✅ Performance benchmarks met
✅ Security review passed
✅ Accessibility audit passed
✅ Product owner approval
✅ No known critical/high issues
