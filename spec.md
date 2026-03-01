# Informative Sandhu

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- A universe-themed informational website called "Informative Sandhu"
- Homepage with a hero section featuring the site name and a tagline about exploring the universe
- Navigation bar with links to sections: Home, Planets, Stars, Galaxies, Space Facts
- Planets section: info cards for each planet in the solar system (name, type, distance from sun, key facts)
- Stars section: info cards for notable stars (Sun, Sirius, Betelgeuse, Proxima Centauri, etc.)
- Galaxies section: info cards for notable galaxies (Milky Way, Andromeda, etc.)
- Space Facts section: interesting/fun facts about the universe displayed as a list or cards
- Footer with site name

### Modify
- None

### Remove
- None

## Implementation Plan
1. Backend: Store universe data (planets, stars, galaxies, space facts) as structured records in Motoko. Expose query functions to fetch each category.
2. Frontend: Build a multi-section single-page app with a sticky nav, hero, and 4 content sections. Each section renders data fetched from the backend as visually rich info cards.
