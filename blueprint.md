# SonicStream - SaaS E-commerce for Sound Effects & Samples

SonicStream is a premium marketplace for high-quality sound effects and musical samples tailored for video creators, game developers, and music producers. It features a modern, intuitive interface with built-in anti-piracy measures and a seamless purchase flow.

## Project Overview
- **Framework:** Next.js 15 (App Router)
- **UI Library:** Material UI (MUI)
- **Icons:** MUI Icons
- **Animations:** Framer Motion
- **State Management:** React Context (for Cart)
- **Anti-Piracy:** Audio watermarking, disabled right-click on audio elements, and secure download links.

## Features
- **Intuitive Browsing:** Filterable and searchable grid of sound effects.
- **Audio Previews:** Low-bitrate, watermarked previews with a custom player.
- **Shopping Cart:** Persistent cart for multiple items.
- **Checkout Flow:** streamlined checkout process.
- **User Dashboard:** Access to purchase history and high-quality downloads.
- **Responsive Design:** Optimized for mobile, tablet, and desktop using MUI's responsive grid.

## Current Progress & Plan

### Phase 1: Foundation (Current)
- [x] Create `blueprint.md`.
- [ ] Initialize project with MUI.
- [ ] Define MUI theme (Dark/Vibrant).
- [ ] Set up Root Layout and Navigation.

### Phase 2: Browsing & Discovery
- [ ] Implement Audio Player component with anti-piracy features.
- [ ] Create Product Grid with search/filter.
- [ ] Implement "Watermarked Preview" logic.

### Phase 3: Cart & Checkout
- [ ] Create Cart Context.
- [ ] Build Cart Page.
- [ ] Build Mock Checkout Page.

### Phase 4: User Dashboard & Anti-Piracy
- [ ] Create User Dashboard page.
- [ ] Implement secure download mechanism (mocked).
- [ ] Add right-click protection and source obfuscation for previews.

## Design System
- **Theme:** Dark Mode by default.
- **Primary Color:** Electric Blue (`#3B82F6`)
- **Secondary Color:** Deep Purple/Indigo (`#6366F1`)
- **Background:** Deep Charcoal with MUI's Paper elevation for cards.
- **Typography:** Roboto (MUI default) with customized headers.
- **Effects:** Multi-layered shadows (MUI elevations), and smooth transitions via Framer Motion.
