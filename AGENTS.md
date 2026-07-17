# Current Engineering Guide

Current is a desktop-first Sales Operating System for Drink H2O.

This is an internal productivity application.
It is NOT a marketing website.

---

## Mission

Every screen must answer one question:

> What should I do next?

Current exists to help sales reps spend less time managing software and more time selling.

---

# Design Philosophy

The application should feel:

- Calm
- Fast
- Spacious
- Confident
- Premium

Think:

- Apple
- Linear
- Craft

Do NOT imitate:

- Salesforce
- HubSpot
- Monday
- Generic admin dashboards

---

# UI Rules

Desktop first.

Large typography.

Generous whitespace.

Very subtle borders.

Rounded corners.

No gradients.

No heavy shadows.

No unnecessary colors.

No charts unless they directly drive action.

Avoid tables whenever possible.

Prefer cards and workspaces.

---

# Product Philosophy

Current is NOT a CRM.

Current is a Sales Operating System.

Every feature should move the salesperson toward their next action.

History is important.

Action is more important.

---

# Engineering Standards

Use:

- TypeScript
- App Router
- Reusable components
- Small focused files
- Strong typing
- Server Components by default
- Client Components only when necessary

Never duplicate components.

Never duplicate styles.

Prefer composition over large files.

---

# Code Style

Readable beats clever.

Simple beats complex.

If a component exceeds roughly 250 lines,
consider breaking it apart.

---

# UX Standards

Every screen should answer:

What should I do next?

Navigation should disappear into the background.

The current task should dominate the screen.

---

# Performance

Prefer server rendering.

Avoid unnecessary client state.

Avoid unnecessary libraries.

Fast interactions are a feature.

---

# Workflow

Before implementing:

Understand the user's workflow.

After implementing:

Run:

npm run build

Fix every error.

Do not leave TODOs.

Do not change unrelated files.

Do not modify Git unless explicitly instructed.

---

# Success

Current becomes the first application the user opens every workday.

If Current is faster and more enjoyable than Apple Notes, Copper, and spreadsheets combined, the project has succeeded.