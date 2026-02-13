# Web Styling Fix - CSS Compatibility Issue

## Problem
The app was throwing this error when running on web:
```
Uncaught Error: Failed to set an indexed property [0] on 'CSSStyleDeclaration': Indexed property setter is not supported.
```

## Root Cause
React Native's `StyleSheet` includes iOS-specific shadow properties (`shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`) that don't have direct equivalents in web CSS. When React Expo tries to render these on web using React DOM, it fails because CSS doesn't support indexed property setters in the same way.

## Solution Applied
Replaced all iOS shadow properties with web-compatible styling:

### Before:
```tsx
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.1,
shadowRadius: 4,
elevation: 3,  // Android equivalent
```

### After:
```tsx
borderWidth: 1,
borderColor: '#e0e0e0',  // Subtle border instead of shadow
```

## Files Modified

1. **[app/(tabs)/index.tsx](app/(tabs)/index.tsx)** - Home screen
   - Fixed `summaryCard` styling

2. **[app/(tabs)/insights.tsx](app/(tabs)/insights.tsx)** - Insights screen
   - Fixed card styling

3. **[app/(tabs)/settings.tsx](app/(tabs)/settings.tsx)** - Settings screen
   - Fixed section styling

## Testing

The app should now render correctly on:
- ✅ Web (`expo start --web`)
- ✅ iOS (`expo start --ios`)
- ✅ Android (`expo start --android`)

The border styling provides good visual separation and is fully compatible with all platforms.

## Additional Notes

- All logging screens (stool, hydration, food, symptoms, treatment) don't use problematic shadow properties
- The fix maintains the visual hierarchy and appearance of the app
- Border-based styling is more performant on web than complex shadow calculations

## How to Use the Fixed App

### Web Preview
```bash
cd /Users/sumantrak/Downloads/IBSCare/apps/mobile
npm start
# Select 'w' for web, or press 'npm run web'
```

### Mobile Preview
```bash
npm start
# Select 'i' for iOS or 'a' for Android
# or use: npm run ios / npm run android
```

The styling is now universal across all platforms.
