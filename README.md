# The Modern Barber - Website

A modern, responsive website for a premium barber shop built with HTML5, CSS3, and vanilla JavaScript.

## 📦 Required Assets

### 1. Logo Files
- **Format**: SVG (preferred) or high-resolution PNG
- **Files Needed**:
  - `assets/logo.svg` - Main logo (dark version)
  - `assets/logo-light.svg` - Light version for dark backgrounds
- **Dimensions**: Minimum 300x100px (vector for SVG)
- **Transparent Background**: Yes

### 2. Hero Image
- **File**: `assets/images/hero-bg.jpg`
- **Dimensions**: 1920x1080px (16:9 aspect ratio)
- **Quality**: High resolution (min 72 DPI)
- **Content**: Professional barbershop interior or stylist at work

### 3. Barber Photos
- **Location**: `assets/images/barbers/`
- **Files**:
  - `barber1.jpg` - Portrait of first barber
  - `barber2.jpg` - Portrait of second barber
  - `barber3.jpg` - Portrait of third barber
- **Dimensions**: 600x800px (3:4 aspect ratio)
- **Style**: Professional headshots with consistent lighting

### 4. Gallery Images
- **Location**: `assets/images/gallery/`
- **Files**: `gallery1.jpg` through `gallery6.jpg`
- **Dimensions**: 1200x800px (3:2 aspect ratio)
- **Content**: Before/after shots, styling process, finished looks
- **Naming**: Descriptive filenames (e.g., `beard-trim-before.jpg`)

### 5. Favicon & App Icons
- **Files**:
  - `favicon.ico` (32x32px)
  - `apple-touch-icon.png` (180x180px)
  - `favicon-32x32.png` (32x32px)
  - `favicon-16x16.png` (16x16px)
  - `site.webmanifest` (with icon references)

### 6. Social Media Assets
- **File**: `assets/images/og-image.jpg`
- **Dimensions**: 1200x630px (for social sharing)
- **Content**: Branded image with logo and tagline

## 🎨 Customization Guide

### 1. Branding & Assets

#### Logo & Images
- **Location**: `assets/` directory
- **Files to Replace**:
  - `logo.svg` - Main logo (SVG format recommended)
  - `logo-light.svg` - Light version for dark backgrounds
  - `assets/images/` - All website images

#### Required Images:
| File | Dimensions | Purpose | Location to Update |
|------|------------|---------|-------------------|
| `hero-bg.jpg` | 1920x1080px | Hero section background | `index.html` (hero section) |
| `barber1-3.jpg` | 600x800px | Barber profiles | `js/main.js` (barbers array) |
| `gallery1-6.jpg` | 800x800px | Portfolio gallery | `js/main.js` (galleryImages array) |

### 2. Content Updates

#### Main Content (`index.html`)
- **Business Name**: Line 7 (title tag)
- **Taglines**: Hero section (h1 and p.lead)
- **Contact Information**: Footer section
- **Business Hours**: Footer section
- **Address & Map**: Update Google Maps iframe (if applicable)

#### Services & Pricing (`js/main.js`)
- **Location**: Around line 50
- **Update**: The `services` array with your actual services, prices, and descriptions

#### Barbers/Team (`js/main.js`)
- **Location**: Around line 120
- **Update**: The `barbers` array with your team members' details

#### Testimonials (`js/main.js`)
- **Location**: Around line 170
- **Update**: The `testimonials` array with real client feedback

### 3. Styling (`css/styles.css`)

#### Color Scheme (Lines 3-10)
```css
:root {
    --color-dark: #1a1a1a;        /* Dark Charcoal */
    --color-light: #f8f8f8;       /* Off-White */
    --color-accent: #c19a6b;      /* Gold */
    --color-accent-dark: #a07a4b; /* Darker Gold */
    /* ... */
}
```

#### Typography (Lines 12-14)
- **Update**: Font families from Google Fonts if desired
- **Current**: 
  - Headings: Playfair Display
  - Body: Roboto

### 4. Contact Form
- **Location**: `index.html` (commented out by default)
- **Action**: Update the form action URL to your preferred form handler
- **Fields**: Customize form fields as needed

## 🚀 Deployment

### Local Preview
1. Install Live Server extension in VS Code
2. Right-click `index.html` and select "Open with Live Server"

### Production Deployment
1. Upload all files to your web hosting
2. Ensure all file paths are correct
3. Test all forms and interactive elements

## 🛠 Technical Requirements

### Image Optimization
- **Format**: WebP or JPEG
- **Max Width**: 2000px for large images
- **Quality**: 80% for JPEGs
- **Tools**: Use TinyPNG or similar for compression

### Browser Testing
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile devices

## 📝 Notes
- All images in the `assets/images` directory are placeholders. Replace them with your own high-quality images.
- Update all social media links in the footer and team sections.
- Test all links and forms before going live.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Replace all placeholder content and images with your actual business information before publishing.*
