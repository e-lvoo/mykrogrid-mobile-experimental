# MyKroGrid client operations mobile app

An Expo Go React Native app that keeps the client operations workflows and local sample data, with a consistent navy header and floating five-item navigation.

## Run with Expo Go

1. Install Node.js and the Expo Go app on your phone.
2. Run `npm install`.
3. Run `npm start` and scan the QR code with Expo Go.

## Screens and navigation

The persistent navigation provides Dashboard, Facility Audit, All Facilities, Resources, and Profile. The drawer keeps Dashboard, Facility Audit, All Facilities, Resources, Notifications, Profile Settings, and Logout. Facility details, audit details, client creation, and grid assignment remain reachable from their existing entry points.

Dashboard includes the circular battery level and estimated runtime panel, compact portfolio KPIs, existing energy charts, and a collapsible daily solar energy grid within Solar Energy Generation. Facility and audit KPI cards use compact layouts; secondary All Grids portfolio totals are collapsed until opened.

Data remains local sample data. The app does not connect to the production service.
