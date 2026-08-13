# TaskFlow

TaskFlow is a TypeScript React Native task manager built as an offline-first take-home assignment. Local SQLite data is the source of truth; Firestore is the per-user sync backend.

## Features

- Firebase email/password authentication with session restoration and auth-driven protected navigation.
- Create, edit, view, complete, and soft-delete tasks. Tasks include due/reminder times and timestamps.
- SQLite persistence and a durable sync queue: task edits work without a connection and survive restarts.
- NetInfo-triggered Firestore synchronization, explicit sync state in the UI, local Notifee reminders, and light/dark/system selection.
- Redux Toolkit state, optimized `FlatList` rows, memoized list items, form validation, friendly errors, and confirmation before deletion.

## Architecture

```
screens/components → Redux thunks → TaskRepository → SQLite (source of truth)
                                      ↓
                                 sync_queue → SyncService → Firestore
```

`TaskRepository` is the only SQLite access point. `firestoreService` and `authService` isolate Firebase. UI never calls Firebase or SQLite directly. The sync worker has a single-flight guard, pushes ordered local operations, then pulls remote documents.

Conflict policy: deterministic last-write-wins using client `updatedAt` milliseconds. A remote task is applied only when it is not older than the local copy. Deletes are tombstones (`deleted: true`), so an offline delete wins against an older remote update. The queue collapses repeated changes for the same task before upload.

## Structure

```
src/
  app/{navigation,providers}  components/{common,task}  database/sqlite
  models  repositories  services/{connectivity,firebase,notifications,sync}
  screens/{auth,tasks,settings}  store/slices  theme  utils
__tests__/                 firestore.rules
```

## Libraries

- `@react-native-firebase/{app,auth,firestore}`: native Firebase auth and Firestore.
- `react-native-sqlite-storage`: durable relational local store.
- `@react-native-community/netinfo`: genuine reachability changes.
- `@notifee/react-native`: native scheduled local notifications.
- `@reduxjs/toolkit` / `react-redux`: predictable UI state and async orchestration.
- React Navigation native stack: protected native navigation.

## Setup

1. Install Node 22+ and Android Studio / Xcode as relevant.
2. Run `npm install` in this directory.
3. Copy `.env.development.example` to `.env.development`. Repeat for staging/production; do not commit the resulting files. `APP_ENV` is available through `react-native-config` for non-secret build labeling.
4. Create three separate Firebase projects (or clearly separated Firebase app registrations) for dev, staging, and production. Enable Email/Password in Firebase Authentication.
5. Download each environment's Android `google-services.json` to `android/app/` and iOS `GoogleService-Info.plist` to `ios/`. Configure the correct files per build flavor/scheme; these files must never be committed.
6. Deploy `firestore.rules` with `firebase deploy --only firestore:rules`.

**7. In order to run the app, keep a virtual device open on Android Studio, open command prompt, traverse to TaskFlow folder, and run the command "npx react-native run-android".**

The Firebase native modules initialize from platform Firebase configuration. No API key, password, service account, or Firebase config is hardcoded in the source.

## Platform configuration still required

This source tree intentionally does not include generated Android/iOS projects or Firebase credential files. Start from the current React Native template (or `npx @react-native-community/cli init TaskFlow`), install the dependencies, then follow each library's native installation steps.

- Android: apply `com.google.gms.google-services`, add the Firebase BoM/plugin setup, and add Notifee permissions/channels. Android 13 requires `POST_NOTIFICATIONS`; alarms may require `SCHEDULE_EXACT_ALARM` depending on product policy.
- iOS: run `bundle exec pod install` / `pod install`, add the plist, and enable notification capability. Test scheduled notifications on a physical device.
- For production scheduling reliability, decide whether exact alarms are justified by product requirements and document that policy in Play Console.

## Commands

```sh
npm install
npm run start
npm run android       # development Android build
npm run ios           # development iOS build (macOS only)
npm run typecheck
npm run lint
npm test
```

Build staging and production from their matching native flavor/scheme and matching `.env.*` file. Do not use a production Firebase plist/json in dev or staging.

## Local database and sync behavior

The database contains `tasks` and `sync_queue`; initialization is idempotent and never drops data. Every create/update/delete transaction updates the task and rewrites its one queued operation. The UI is updated optimistically only after the local transaction succeeds. Connectivity changes trigger sync; failures leave the queue intact and show a retryable error. Firestore paths are `users/{uid}/tasks/{taskId}` and the included rules restrict ownership.

## Limits and future work

- Date entry currently uses local ISO text to avoid adding a heavy date-picker dependency; replace it with platform pickers for the final product.
- Theme selection is Redux-only. Persist it with a small dedicated preferences table in the next migration.
- There is no FCM server push; local reminders are intentionally prioritized. Add FCM only with a secured server/Cloud Function.
- Add Firebase emulators, repository integration tests, automated migrations, build flavors/schemes, and telemetry before release.

## Assignment checklist

| Requirement | Location |
| --- | --- |
| Auth/session/protected routes | `authService`, `authSlice`, `RootNavigator` |
| CRUD, details, filters, validation | `tasksSlice`, task screens, `validation.ts` |
| Offline SQLite + queue | `database/sqlite`, `TaskRepository` |
| Connectivity, retryable sync, conflicts | `connectivityService`, `SyncService` |
| Local notifications | `notificationService`, task thunks |
| Theme/performance | `theme`, `TaskListScreen`, `TaskRow` |
| Environment/security | `.env*.example`, `firestore.rules`, `.gitignore` |
| Tests/documentation | `__tests__`, this README |

## Suggested Loom walkthrough

1. Show the folder boundaries and the UI→repository→SQLite→sync flow.
2. Create a task offline, restart, then reconnect and show queue/sync status.
3. Demonstrate completing, editing a reminder, and deleting a task.
4. Walk through Firestore rules and the last-write-wins/tombstone decision.
5. Show theme, auth restoration, and tests.
