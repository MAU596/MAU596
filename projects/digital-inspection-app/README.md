# Digital Inspection Workflow App

A React Native and Expo demonstration of a structured mobile field checklist. It shows how a paper-based or informal inspection flow can be represented as guided digital data capture with a live completion summary.

## What it demonstrates
- Functional React components and hooks.
- Reusable, data-driven checklist rendering.
- Local state management and event handling.
- Structured condition values and general notes.
- A live summary of completed, attention-required and unchecked items.
- Mobile UI composition using React Native components.

## Run locally

1. Create a fresh Expo project using the blank template:
   ```bash
   npx create-expo-app@latest digital-inspection-demo --template blank
   ```
2. Replace the generated `App.js` with the `App.js` in this folder.
3. Start the project:
   ```bash
   cd digital-inspection-demo
   npx expo start
   ```
4. Open it in Expo Go or an Android emulator.

No additional libraries are required beyond the standard blank Expo template.

## Demo checklist
- Exterior bodywork
- Glass and mirrors
- Lighting
- Tyres and wheels
- Interior
- Safety equipment

Each item can be marked as OK, Needs attention or Not checked. Notes and inspection state are held locally in the app state.

## Scope and limitations
This is a UI and state-management demonstration only. It does not capture photographs, generate official reports, store data remotely, identify real vehicles or connect to any company system. All displayed content is generic and intended for learning.