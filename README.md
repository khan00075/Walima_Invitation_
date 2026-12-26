# Walima Invitation — Shoeb Khan & Aiyesha Siddiqua

A premium, cinematic digital **Dawat-e-Walima** invitation featuring elegant Islamic design, golden animations, and a memorable interactive opening experience.

## Overview

This project is a personalized digital invitation for the **Dawat-e-Walima** of **Shoeb Khan and Aiyesha Siddiqua**. It combines traditional Muslim wedding aesthetics with modern web interactions to create an elegant, immersive experience for guests.

The invitation focuses exclusively on the **Dawat-e-Walima** celebration on **Sunday, 31 January 2027**, with event details, family introductions, venue directions, live countdown, scratch-to-reveal card, and sharing options.

## Features

- **Cinematic Video Intro** — Full-screen opening video triggered on first tap with celebratory confetti transition.
- **Islamic-Inspired Design** — Elegant geometric patterns, ornamental dividers, Arabic calligraphy, and refined typography.
- **Golden Visual Effects** — Atmospheric lighting, falling petals/snow particles, gold shimmer, and smooth transitions.
- **Interactive Scratch-to-Reveal** — Responsive sage-green glitter heart card that guests can scratch to reveal the couple's names and date.
- **Live Countdown** — Real-time countdown timer to Dawat-e-Walima (`31 January 2027, 7:00 PM IST`).
- **Walima Event Details** — Centered invitation card with date, Islamic date, time, venue, copyable address, and Add to Google Calendar link.
- **Family Introductions** — Separate groom and bride family details, including father, respected paternal uncles, and brothers.
- **Location Integration** — Direct Google Maps link and copy-to-clipboard address button for the Walima venue.
- **Digital QR Code & Sharing** — WhatsApp sharing and scannable QR code for easy access.
- **Responsive Design** — Optimized for mobile phones, tablets, and desktops.
- **Optional Background Music** — Guest-controlled audio playback with a floating player pill.
- **Accessibility** — Skip-intro option and `prefers-reduced-motion` support.

## Event Details

### Dawat-e-Walima

- **Date:** Sunday, 31 January 2027
- **Islamic Date:** 23rd Sha'ban 1448 Hijri (Inshallah)
- **Time:** 7:00 PM - 11:00 PM
- **Venue:** Jivdani Shaadi Ground
- **Address:** D-Mart, opposite SBS Global School, Ekvira Darshan, Virar East
- **City:** Vasai-Virar, Maharashtra 401305, India

[View Walima Venue on Google Maps](https://www.google.com/maps/place/Jivdani+Shaadi+Ground/@19.4405545,72.8129643,17z/data=!3m1!4b1!4m12!1m5!3m4!2zMTnCsDI2JzI2LjUiTiA3MsKwNDgnNTUuOSJF!8m2!3d19.4406805!4d72.8155281!3m5!1s0x3be7a953d40c5a87:0x8fc096c054eea3dd!8m2!3d19.4405545!4d72.8155392!16s%2Fg%2F11yzt87_0y?entry=ttu&g_ep=EgoyMDI2MTEyMi4wIKXMDSoASAFQAw%3D%3D)

## Couple Details

| Detail           | Information       |
| ---------------- | ----------------- |
| Groom            | Shoeb Khan        |
| Bride            | Aiyesha Siddiqua  |
| Groom's Father   | Shamsheer Khan    |
| Wedding Monogram | S & A             |

## Family Details

### Groom's Family

**Son of:** Shamsheer Khan

**Respected Chacha & Taya Jan:**

- Khurshid Qasmi
- Tabraiz Khan
- Tauheed Khan

**Brothers of the Groom:**

- Wasim Khan
- Imran Khan
- Aamir Khan
- Asif Khan

**Invitation:** Cordially Invited by Shamsheer Khan & Family.

### Bride's Family

**Daughter of:** Haji Shamsul haque Choudhary

## Design Direction

- **Primary Colors:** Forest/emerald green (`#243A2D`), antique gold (`#B58B35`), and warm ivory (`#F8F3E8`).
- **Visual Style:** Royal, elegant, cinematic, and timeless.
- **Typography:** `Cormorant Garamond`, `Playfair Display`, `Great Vibes`, `Amiri` (Arabic), and `Plus Jakarta Sans`.
- **Animations:** Smooth CSS transitions, gold shimmer, confetti bursts, and falling particle effects.

## Technology

- Next.js 16 (App Router + Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- `lucide-react`
- `canvas-confetti`
- Google Maps & Google Calendar integration

## Project Structure

The main wedding information is maintained centrally in `src/data/wedding.ts` (`weddingData` object) with TypeScript interfaces:

- `WeddingEvent` — Event date, Islamic date, timing, venue, address, and Google Maps URL.
- `FamilySide` — Bride and groom family information.
- `GalleryItem` — Artwork/card gallery items and captions.
- `WeddingData` — Centralized invitation configuration.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/luffy454545/Shoeb_Ayesha_Wedding_Invitation.git
cd Shoeb_Ayesha_Wedding_Invitation
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Project Guidelines

- Use authentic invitation details and supplied artwork/media.
- Maintain a consistent emerald green, antique gold, and ivory color palette.
- Ensure event dates, Islamic dates, timings, and venue details stay accurate.
- Keep family introductions organized and clearly distinguish paternal uncles from brothers.
- Optimize images, animations, and media for mobile performance.
- Respect accessibility preferences and browser autoplay restrictions.

## License

This is a personalized digital Walima invitation project for Shoeb Khan & Aiyesha Siddiqua. Update the license according to the intended use and distribution of the project.
