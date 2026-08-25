# Pixel Gallery 📸

> **CodeAlpha Frontend Development Internship — Task 1**  
> A modern, responsive, and feature-packed Image Gallery web application built using pure **HTML5, CSS3, and Vanilla JavaScript** (zero external frameworks or libraries).

---

## 🌟 Project Overview

**Pixel Gallery** is an interactive, visual-rich image gallery crafted for optimal user experience across all screen sizes. Featuring high-definition curated imagery across multiple categories, an intuitive live search system, dynamic filtering, full-featured lightbox with infinite looping, thumbnail previews, keyboard controls, and customizable themes (Dark/Light).

---

## ✨ Key Features

### 1. 🎨 Modern & Aesthetic UI
- **Glassmorphism Design**: Sleek dark and light themes with subtle translucent backdrops, ambient glows, and refined borders.
- **Micro-Interactions & Animations**: Staggered card entrance animations, smooth hover zooms, interactive heart-burst likes, and transitions.
- **Branded Preloader**: Clean animated loader displaying while high-res assets load.
- **Theme Switcher**: Instant toggle between Dark Mode and Light Mode with local storage persistence.

### 2. 🗂️ Dynamic Category Filtering
- **Category Filter Tabs**: Filter images by **All**, **Nature**, **Technology**, **Travel**, and **Animals**.
- **Live Item Count Badges**: Real-time counter badges on each category tab.
- **Active State Highlights**: Animated glowing pills indicating the active filter.

### 3. 🔍 Real-Time Live Search
- **Instant Search Bar**: Filter instantly across image titles, descriptions, categories, authors, and hashtags.
- **Clear Search Button**: One-click reset for quick searching.
- **Zero-Result Empty State**: Informative fallback UI with a quick reset button when searches yield no matches.

### 4. 🖼️ Responsive Image Grid
- **Responsive Layout**: Adapts seamlessly to Mobile (<480px), Tablet (768px), and Desktop screens (1200px+).
- **View Toggle**: Switch between **Dense Grid** (3-4 columns) and **Wide Cards** (1-2 columns) view.
- **Image Card Overlays**: Displays category badges, title, description preview, hashtags, and quick inspect actions.

### 5. 🔍 Fullscreen Lightbox Modal
- **High-Definition View**: Crisp fullscreen modal with background blur.
- **Image Counter**: Dynamic counter showing active position (e.g., `03 / 16`).
- **Infinite Navigation**: Next & Previous buttons with wrap-around looping (last to first and first to last).
- **Thumbnail Carousel**: Interactive thumbnail strip at the bottom of the lightbox to jump directly to any photo.
- **Action Toolbar**:
  - ❤️ **Like / Favorite**: Save photos to your favorites list.
  - 📥 **Download HD**: Download high-resolution images directly.
  - ⛶ **Fullscreen Toggle**: Enter browser fullscreen mode.
  - ✕ **Close**: Dismiss modal via button, backdrop click, or keyboard.

### 6. ⌨️ Keyboard Shortcuts & Touch Support
| Key / Gesture | Action |
| :--- | :--- |
| <kbd>→</kbd> / <kbd>L</kbd> | Navigate to Next Image |
| <kbd>←</kbd> / <kbd>J</kbd> | Navigate to Previous Image |
| <kbd>ESC</kbd> | Close Lightbox Modal |
| <kbd>F</kbd> | Toggle Fullscreen |
| <kbd>/</kbd> | Focus Search Bar |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Open Focused Card |
| **Swipe Left / Right** | Navigate images on Mobile Touchscreens |

### 7. 🚀 Performance & Extras
- **Scroll-to-Top Button**: Floating action button with an SVG circular scroll-depth progress ring.
- **Favorites System**: Bookmark liked photos and view them with a single click.
- **Network Resilience**: Automatic SVG fallback image handling if offline.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic markup, accessible roles (`dialog`, `tablist`, `button`), ARIA attributes.
- **CSS3**: CSS Custom Properties (Variables), Flexbox, CSS Grid, Media Queries, Keyframe Animations, Backdrop Filter.
- **Vanilla JavaScript (ES6+)**: Pure JS DOM manipulation, Event delegation, Fullscreen API, Web Storage API (`localStorage`), Touch Event Handlers.
- **Icons**: Font Awesome 6 (Free CDN).
- **Typography**: Google Fonts (*Outfit* & *Plus Jakarta Sans*).

---

## 📂 Project Structure

```text
image-gallery/
│
├── index.html        # Main semantic HTML5 markup
├── style.css         # Complete responsive design system & animations
├── script.js         # JavaScript application logic, lightbox & filters
├── README.md         # Documentation & submission details
└── images/           # Directory for local offline images/assets
    └── README.md
```

---

## 🚀 How to Run the Project

1. **Clone or Download** the repository to your local computer:
   ```bash
   git clone <repo-url>
   ```
2. **Navigate** into the project directory:
   ```bash
   cd "Project 1"
   ```
3. **Open the application**:
   - Simply double-click `index.html` to launch it directly in any modern web browser (Google Chrome, Firefox, Safari, Edge, Brave).
   - Alternatively, open with VS Code and use the **Live Server** extension.
   - Or start a quick static server via terminal:
     ```bash
     # Python 3
     python -m http.server 3000
     # Or Node.js
     npx serve .
     ```

---

## 📱 Mobile Responsiveness

The application is thoroughly tested and optimized for:
- 📱 **Mobile** (iPhone, Samsung Galaxy, Pixel — 360px to 480px)
- 📟 **Tablets & iPads** (768px to 1024px)
- 💻 **Desktops & Ultrawide Displays** (1200px to 4K)

---

## 👨‍💻 Submission Info

- **Internship**: CodeAlpha Frontend Development Internship
- **Task**: Task 1 – Image Gallery
- **Stack**: Pure HTML, CSS, JavaScript (No external frameworks)

---
*Built with ❤️ for CodeAlpha Internship Task 1.*
