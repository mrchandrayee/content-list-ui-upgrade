# Content List UI Upgrade

A responsive HTML/CSS/JavaScript recreation of the supplied 11.7-second **CONTENT LIST UI UPGRADE** video.

## Exact visible content recreated
Both cards show the heading **Our Resources** and these 10 items:
1. Getting Started
2. UI Components
3. Design Systems
4. Templates & Kits
5. Code Examples
6. Animation Library
7. Accessibility Guide
8. Performance Guide
9. Best Practices
10. Community Resources

Basic card:
- White card with dark slate bullets.
- One selected/hovered item accent in purple.
- Footer strip: “10 Resources Included”.

Premium card:
- Heading subtitle: “Level up your skills”.
- Purple circular bullets and subtle row separators.
- Hover/keyboard-focus highlight with animated bullet glow.
- Purple gradient footer with check icon and “10 Resources Included”.

## Functionality
- Hover and keyboard focus preview resource names.
- Click a resource to select it.
- Matching resource is selected in both Basic and Premium cards.
- Selection state and item count are announced in the helper line.
- Accessible focus states and responsive mobile layout.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
content-list-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source fidelity note
The video clearly shows the title, both card designs, all 10 resource labels, the Premium subtitle and footer wording. The source-code preview is too small to transcribe every character confidently. This is a runnable reconstruction of the visible layout and interactions, not a byte-for-byte extraction of the original source code.
