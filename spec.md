# ProLevel AI

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full landing page for "ProLevel AI" — AI-powered athletic performance analysis app
- Hero section with Sky Blue gradient, scan-effect overlay on athlete background, prominent "Upload Your Play" CTA in Vibrant Orange
- Drag-and-drop video upload zone (functional, using blob-storage)
- "Pro-Mirror" section: interactive skeletal overlay graphic comparing user to international benchmarks, joint angle tracking visualization
- "Energy Bar" Dashboard section: battery/stamina UI element in Warm Gold showing Energy Remaining and Time to Peak Recovery
- "Weak Spot" Heatmap section: human silhouette SVG with glowing orange zones indicating injury risk/movement errors
- "How It Works" three-step section: Record → Analyze → Dominate
- "Meet the Creator" founder/contact section at the bottom
- Navigation bar: minimal, icon-forward, mobile responsive
- Mobile-first responsive design with large touch targets throughout
- Video upload state management: upload progress, success state, analysis pending state

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Select blob-storage component for video upload
2. Generate Motoko backend with video upload metadata storage, analysis result stubs, energy/recovery data
3. Build full React frontend:
   - Nav bar (logo, minimal links, mobile hamburger)
   - Hero section (Sky Blue gradient, scan line animation, orange Upload CTA, drag-drop upload modal)
   - How It Works (3-step: Record, Analyze, Dominate)
   - Pro-Mirror section (SVG skeletal overlay, benchmark comparison bars)
   - Energy Bar Dashboard (animated battery/stamina bar in Warm Gold)
   - Weak Spot Heatmap (human silhouette SVG with pulsing orange glow zones)
   - Meet the Creator section
   - Footer (Deep Navy)
4. Apply deterministic data-ocid markers on all interactive surfaces
5. UI Craft polish pass for visual quality
6. Deploy
