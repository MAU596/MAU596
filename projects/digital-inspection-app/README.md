# Digital Inspection Workflow App

<p>
  <img src="https://img.shields.io/badge/React%20Native-Mobile%20UI-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React Native">
  <img src="https://img.shields.io/badge/Expo-Blank%20template-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/Data-Local%20state-475569?style=flat-square" alt="Local state">
</p>

A React Native and Expo demonstration of a structured mobile field checklist. It shows how an informal inspection can be represented as guided digital data capture with a live completion summary.

## Interface preview

![Conceptual preview of the digital inspection interface](preview.svg)

<sub>Conceptual UI preview for portfolio presentation — not a screenshot captured from a running app.</sub>

## What it demonstrates

- Functional React components and hooks.
- Reusable, data-driven checklist rendering.
- Local state management and event handling.
- Structured condition values and general notes.
- Live summary of completed, attention-required and unchecked items.
- Mobile UI composition using React Native components.

## Demo checklist

| Inspection area | Example check |
|---|---|
| Exterior bodywork | Panels and visible exterior condition |
| Glass and mirrors | Windscreen, windows and mirrors |
| Lighting | Headlights, indicators and rear lights |
| Tyres and wheels | Visible tyre and wheel condition |
| Interior | Seats, dashboard and cabin condition |
| Safety equipment | Basic equipment presence |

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

## Scope & limitations

This is a UI and state-management demonstration only. It does not capture photographs, generate official reports, store data remotely, identify real vehicles or connect to any company system. All displayed content is generic and intended for learning.
