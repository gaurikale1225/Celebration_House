# Celebration House — Birthday & Party Celebration Website

**Tagline:** *"Make Every Celebration Special!"*

A modern, joyful, and fully responsive static landing page website for **Celebration House**, a birthday party decoration and celebration essentials business.

---

## Folder Structure

```text
celebration-house/
│
├── index.html          # Semantic HTML5 landing page
├── css/
│   └── style.css       # Custom CSS3 styling & animations
├── js/
│   └── script.js       # Interactive gallery, lightbox, confetti & WhatsApp booking
├── images/
│   ├── logo.png        # Official Celebration House logo
│   ├── hero.jpg        # Hero celebration setup photography
│   ├── about.jpg       # About section photography
│   ├── services/       # 8 birthday & celebration service images
│   ├── gallery/        # Filterable decoration gallery images
│   └── products/       # 12 celebration item images
└── README.md           # Project documentation
```

## Technology Stack

- **HTML5** & **CSS3**
- **Vanilla JavaScript (ES6+)**
- **Bootstrap 5.3.3** & **Bootstrap Icons**
- **Google Fonts** (`Fredoka` & `Plus Jakarta Sans`)
- **AOS (Animate On Scroll)**
- **Swiper.js 11**

## Key Features

- **Brand Palette:** Royal Blue (`#0646A5`), Celebration Red (`#E51B23`), Golden Yellow (`#FFC928`), Orange (`#FF8A00`), White (`#FFFFFF`), and Light Pink (`#FFF0F5`).
- **Hero Section:** Full-width party backdrop with floating balloons, lightweight HTML5 canvas falling confetti, and floating celebration highlight badges.
- **Our Services:** 8 celebration decoration services with interactive "Explore More" modal previews.
- **Decorations Showcase & Filterable Gallery:** Swiper.js slider plus a 6-category JavaScript-filtered masonry gallery with an interactive keyboard-accessible lightbox modal.
- **Celebration Items:** 12 party essentials with direct WhatsApp enquiry buttons (no fake pricing or checkout).
- **Booking & Enquiry Form:** Client-side validation that prepares a formatted WhatsApp enquiry message and opens WhatsApp for sending.
- **Responsive Design:** Tested across desktop, tablet, and mobile layouts with sticky navigation, floating WhatsApp button, and back-to-top button.

## Configuration

To customize the business WhatsApp number, phone number, email, address, or Google Maps location:

1. Open `js/script.js` and update `CONFIG.whatsappNumber` (digits only with country code, e.g., `919876543210`).
2. Open `index.html` and update the placeholder phone number, email address, street address, and Google Maps embed query in the Contact & Footer sections.

## Running Locally in VS Code

1. Open the `celebration-house/` folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server** (or open `index.html` directly in any modern browser).
