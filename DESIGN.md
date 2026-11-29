# Fungram Design Direction

## Identity
Fungram is a photo-first social sharing web app. The interface stays quiet and structured so user photography remains the primary focal point.

## Dials
- **ENERGY:** 1 (Calm, photo-forward chrome)
- **RHYTHM:** 2 (Consistent feed and grid views with focused 2-column creation and detail modals)
- **MOTION:** 1 (Hover/focus transitions and slide swipes only; no decorative loops)

## Color Palette
- **Light surface:** `#FFFFFF` (primary canvas) and `#F3F4F6` (secondary panels, pills, banners)
- **Dark surface:** `#0F1115` (primary canvas), `#14171D` (navigation chrome), `#181B21` (cards, modals), `#232730` (subtle surfaces)
- **Primary ink:** `#111827` (light) / `#F3F4F6` (dark)
- **Secondary ink:** `#4B5563` (light) / `#9CA3AF` (dark), passing WCAG AA 4.5:1 on both canvases
- **Border:** `#E5E7EB` (light) / `#2D3340` (dark)
- **Primary accent:** `#0095F6` (hover `#1877F2`) reserved for primary CTAs (`Sign In`, `Share`, `Save changes`, `Follow`, `Change photo`)
- **Destructive:** `#ED4956` (hover `#DC2626`) reserved for irreversible actions (`Delete`, `Log out`)
- **Theme behavior:** Follows OS `prefers-color-scheme` by default via `<meta name="color-scheme" content="light dark">` with a 3-state override (`System`, `Light`, `Dark`) in Settings.

## Typography
- **Typeface:** `Plus Jakarta Sans` (with system sans fallback). Chosen for warm humanist proportions and high legibility at small caption and metadata sizes.
- **Scale:** Page headings `18px-20px` semibold, body and captions `14px`, metadata and counters `12px`.

## Components & Elevation
- **Radius:** `6px` (`rounded-md`) for buttons, `8px` (`rounded-lg`) for inputs, cards, and modals, `9999px` (`rounded-full`) for avatars, search pills, and toast notifications.
- **Elevation:** Flat by default with 1px borders; shadows are reserved strictly for top-layer modals, dropdown menus, carousel nav controls, and toasts.
- **Icons:** Single consistent library (`react-icons/fa6`) across navigation, post actions, and modals.
- **Touch targets:** Interactive icon controls expand to at least `44x44px` on viewports `<= 767px`.
