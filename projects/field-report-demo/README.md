# Digital Field Report Demo

<p>
  <img src="https://img.shields.io/badge/React%20Native-Checklist%20UI-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React Native">
  <img src="https://img.shields.io/badge/Expo-Mobile%20prototype-000020?style=flat-square&logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/Output-Report%20preview-0f766e?style=flat-square" alt="Report preview">
</p>

A small React Native demonstration for reviewing a fictional community facility. A guided checklist captures structured decisions, tracks completion and produces a selectable text report preview.

## Interface preview

![Conceptual digital field report preview](preview.svg)

<sub>Conceptual UI preview for portfolio presentation — not a screenshot captured from a running app.</sub>

## Workflow

```mermaid
flowchart LR
    A[Review checklist item] --> B[Choose Pass or Review]
    B --> C[Update local state]
    C --> D{All items reviewed?}
    D -- No --> A
    D -- Yes --> E[Generate report preview]
```

## What it demonstrates

- Reusable checklist data and dynamic rendering.
- Local state management with React hooks.
- Input handling for structured decisions and notes.
- Completion checks before showing the report.
- Automatic text report preview.

## Run locally

1. Create a personal Expo project using the blank template:

   ```bash
   npx create-expo-app@latest field-report-demo --template blank
   ```

2. Replace the generated `App.js` with the file in this folder.
3. Run `npx expo start` from the project directory.
4. Open the project in Expo Go or an emulator.

## Scope & limitations

This is a local UI prototype. It does not persist data, access a network, capture photographs, export PDF files or provide an official safety assessment. Android and iOS execution have not yet been verified.

The sample is independent, uses fictional notes and is not an employer application.
