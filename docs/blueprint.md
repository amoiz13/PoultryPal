# **App Name**: PoultryPal

## Core Features:

- Authentication: Secure email/password login. Each user manages their own isolated farm data. Auto session persistence
- Farm Settings: Stores farm-specific settings like farm name, location, ideal temperature/humidity, and feed cost. Prepares the system for ESP32 environmental comparison logic.
- Flock Management: Allows users to manage multiple flocks with details like name, start date, bird counts, and status. Only one flock can be active at a time. Archived flocks are preserved for historical reports.
- Activity Logging: Enables logging of poultry activities (feed, mortality, water, equipment) with quantity, date, notes, and source. Mortality logs automatically decrease currentBirdCount. Feed/water logs increase totalFeedUsed/totalWaterUsed. Aggregated fields in flock document update on every log addition.
- Dashboard: Displays metrics of the active flock: current birds remaining, mortality percentage, total feed consumed, total water used, feed per bird ratio, and days since flock start. Loads fast using cached and aggregated values.
- Advisory Engine: Provides simple anomaly detection based on rules (mortality rate, feed per bird ratio). Displays contextual suggestions based on logs and farm settings. (Rule-based logic, no full AI model yet.)
- Reports: Generates trend charts for mortality, feed consumption, and water usage. Provides a flock performance summary. Uses historical logs and archived flocks.
- Data Persistence & Performance: Uses Firestore for all data storage. Enables local caching. Dashboard should load using cached + aggregated data. Minimizes read operations.

## Style Guidelines:

- Primary Color: Olive Green (#808000)
- Background: Light Beige (#F5F5DC)
- Accent: Muted Gold (#D4A27A)
- Typography: 'PT Sans'
- Navigation: Bottom Navigation Bar (Dashboard, Flocks, Logs, Reports)
- Use: Line icons
- Use: Clean cards for metrics
- Use: Subtle transitions between screens
- Use: Smooth loading states