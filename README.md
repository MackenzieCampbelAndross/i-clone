# Instagram Clone (`insta-clone`)

A responsive Instagram web clone built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Runs completely client-side with **no database** — authentication uses dummy credentials and all posts, likes, comments, stories, messages, and profile edits persist in `localStorage`.

## Features

- **Dummy Authentication & Sign Up**: Log in with pre-configured demo accounts, use one-click Quick Sign In, or register a new local account.
- **Home Feed & Stories**: Interactive stories bar with full-screen Story Viewer (progress bars, keyboard/tap navigation, story replies), double-tap-to-like heart animation, comments, bookmarks, and post deletion.
- **Create Post**: Upload photos from your device or choose curated presets, apply photo filters (`Original`, `Clarendon`, `Gingham`, `Moon`, `Lark`), and add captions/locations.
- **Explore**: Search posts by caption, location, or creator and filter by category.
- **Direct Messages**: Multi-thread inbox persisted locally.
- **Notifications & Search Drawers**: Quick creator search and activity feed.
- **Profile & Edit Profile**: View your Posts and Saved collections, follow/unfollow creators, and edit your bio/name/website.
- **Light & Dark Mode**: Seamless theme switching.

## Dummy Credentials

All built-in demo accounts use the password `password123`:

| Username | Role | Password |
| :--- | :--- | :--- |
| `alex.rivera` | Photographer | `password123` |
| `maya.lin` | Architect | `password123` |
| `studio.kuro` | Industrial Design | `password123` |

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Tech Stack

- React 19 + TypeScript
- Vite + Tailwind CSS v4
- Lucide React icons
- Sonner toast notifications
