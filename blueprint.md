# Project Blueprint

## Overview

This document outlines the features, design, and implementation plan for the project dashboard application. The application is a Next.js-based dashboard built for a modern, visually appealing user experience.

## Implemented Features

### Core Application
- **Framework:** Next.js with App Router
- **Styling:** Tailwind CSS
- **Linting:** ESLint

### Dashboard UI
- **Main Layout:** A two-column layout with a side navigation bar and a main content area.
- **Header:** Displays the current date, a welcome message, and a search bar.
- **Projects Section:**
  - Lists current projects.
  - Includes a `ProjectProgress` component to display the name, client, status, and progress percentage for each project.
- **Workflow Section:**
  - Visualizes a multi-step workflow process using the `WorkflowStep` component.
- **Social Updates Section:**
  - Shows recent social media updates using the `SocialUpdate` component.

## Current Plan: New Project Modal

### 1. Goal
Create a modal dialog to allow users to add a new project.

### 2. Steps
1.  **Create `NewProjectModal.tsx`:**
    *   Develop a new React component in `src/components/NewProjectModal.tsx`.
    *   The component will be a client component (`"use client"`) to handle state and user interactions.
    *   It will feature a form with input fields for:
        *   Project Name (text input)
        *   Client (text input)
        *   Progress (range slider or number input)
    *   Include "Create Project" and "Cancel" buttons.
2.  **Integrate the Modal into the Main Page:**
    *   Modify `src/app/page.tsx` to manage the modal's visibility state.
    *   Add a "New Project" button to the UI to trigger the modal.
    *   Render the `NewProjectModal` component and pass the necessary props to control its state.
