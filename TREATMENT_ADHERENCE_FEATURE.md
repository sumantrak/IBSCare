# Treatment Adherence Logging Feature

## Overview
Added treatment adherence tracking to allow users to log whether they completed a treatment or skipped it from the home page.

## Home Page Changes
- Added "Did I Do It?" button (green #4CAF50) next to the existing "Treatment" button
- New button links to `/logs/log-treatment-adherence` screen

## New Screen: Treatment Adherence Logger
**File**: [apps/mobile/app/logs/log-treatment-adherence.tsx](apps/mobile/app/logs/log-treatment-adherence.tsx)

Features:
- Select from list of available treatments
- View treatment description and instructions
- Two action buttons:
  - **✓ I Did It!** (green) - Logs treatment as completed
  - **✗ Skipped** (orange) - Logs treatment as skipped
- Fetches real treatment list from API
- Supports logging multiple treatments in sequence

## Backend API Enhancements

### New Endpoint
- **POST `/v1/logs/treatment-skipped`** - Log a skipped treatment
  - Input: `{treatment_id, reason?, notes?}`
  - Output: `{id, message, completed: false}`

### Database Changes
- Added `completed` boolean field to `TreatmentLog` model (default: true)
- Made `effectiveness` nullable to support skipped treatments
- Sample treatment logs updated to include `completed` field

### Updated Schema
**TreatmentLog**:
- `id` (UUID, primary key)
- `user_id` (integer, indexed)
- `treatment_id` (integer, indexed)
- `timestamp` (datetime)
- **`completed`** (boolean) - NEW: Whether treatment was done or skipped
- `effectiveness` (integer, nullable) - NULL if skipped
- `duration_minutes` (integer, nullable)
- `notes` (text)
- `created_at`, `updated_at` (datetime)

## API Examples

### Log Treatment Completed
```bash
curl -X POST http://localhost:8000/v1/logs/treatment \
  -H "Content-Type: application/json" \
  -d '{
    "treatment_id": 1,
    "effectiveness": 8,
    "duration_minutes": 15,
    "notes": "Logged as completed"
  }'
```

### Log Treatment Skipped
```bash
curl -X POST http://localhost:8000/v1/logs/treatment-skipped \
  -H "Content-Type: application/json" \
  -d '{
    "treatment_id": 2,
    "reason": "Too busy today",
    "notes": "Will do tomorrow"
  }'
```

### Retrieve Treatment Logs (Shows Both Completed and Skipped)
```bash
curl http://localhost:8000/v1/logs/treatment
```

Response includes:
```json
{
  "id": "cc91896d-96d8-4bc8-9436-b69291e85cc6",
  "treatment_id": 2,
  "timestamp": "2026-02-12T11:33:20.311047",
  "completed": false,
  "effectiveness": null,
  "duration_minutes": null,
  "notes": "Skipped - Too busy today. Will do tomorrow"
}
```

## Files Modified

1. **Backend**:
   - [services/api/models.py](services/api/models.py) - Added `completed` field to TreatmentLog
   - [services/api/treatments.py](services/api/treatments.py) - Added skipped treatment schema and endpoint
   - [services/api/seed.py](services/api/seed.py) - Updated sample data with `completed` field

2. **Mobile**:
   - [apps/mobile/app/(tabs)/index.tsx](apps/mobile/app/(tabs)/index.tsx) - Added "Did I Do It?" button
   - [apps/mobile/app/logs/log-treatment-adherence.tsx](apps/mobile/app/logs/log-treatment-adherence.tsx) - NEW screen
   - [apps/mobile/app/logs/_layout.tsx](apps/mobile/app/logs/_layout.tsx) - Added route for new screen

## User Flow

1. User taps "Did I Do It?" button on home page
2. Screen loads list of available treatments from API
3. User selects a treatment
4. Screen displays treatment details (description, instructions)
5. User chooses:
   - **✓ I Did It!** - Logs effectiveness rating needed
   - **✗ Skipped** - Logs skip reason with optional notes
6. Success message appears with option to log another treatment or return home

## Features

✅ Real-time treatment list from API
✅ Quick adherence logging (2 buttons)
✅ Treatment details display
✅ Batch logging support (log multiple treatments in one session)
✅ Graceful error handling
✅ Mock data fallback if API unavailable
✅ Web and mobile compatible

## Testing

### Quick Test Steps
1. Start mobile app: `cd apps/mobile && npm start`
2. Verify API is running on `localhost:8000`
3. Tap home → "Did I Do It?" button
4. Select a treatment
5. Click "✓ I Did It!" or "✗ Skipped"
6. Confirm success message

### API Test
```bash
# Check treatment logs
curl http://localhost:8000/v1/logs/treatment | python3 -m json.tool
```

## Benefits

- **Quick Logging**: Faster than detailed treatment logging screen
- **Adherence Tracking**: Important for understanding treatment compliance
- **Flexible**: Users can log as they go or retrospectively
- **Detailed Records**: Includes reason for skipping (if provided)
- **Analytics Ready**: Adherence data can fuel treatment recommendations

## Future Enhancements

- [ ] Adherence statistics on Insights screen
- [ ] Treatment reminder notifications
- [ ] Adherence trends chart
- [ ] Recommended treatments based on past adherence
- [ ] Treatment rescheduling/catch-up features
- [ ] Batch treatment adherence logging

---

**Status**: ✅ Complete and tested
**Date**: February 12, 2026
**API**: Fully functional
**Mobile**: Ready for use
