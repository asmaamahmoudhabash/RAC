# Petrolift-Inspired Website

A modern, professional, and responsive website built with HTML, CSS, JavaScript, and Bootstrap 5, featuring a petrol/teal and white color scheme.

## 🎨 Design Features

- **Color Palette**: Petrol/Teal (#008B8B, #20B2AA) and White
- **Modern & Clean**: Minimal design with ample whitespace
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **RTL Support**: Right-to-left layout for Arabic content
- **Smooth Animations**: Hover effects, transitions, and scroll animations
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured content

## 📁 File Structure

```
testgravity/
├── index.html              # Homepage
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # JavaScript functionality
├── images/                # Image assets (see below)
│   ├── logo.png
│   ├── hero-bg.jpg
│   ├── service-1.jpg to service-6.jpg
│   ├── product-1.jpg to product-8.jpg
│   ├── cert-1.png to cert-6.png
│   ├── about-main.jpg
│   ├── team-1.jpg to team-4.jpg
│   ├── partner-1.png to partner-6.png
│   ├── blog-1.jpg to blog-4.jpg
│   ├── blog-thumb-1.jpg to blog-thumb-3.jpg
│   └── page-header.jpg
└── pages/
    ├── services.html      # Services page
    ├── products.html      # Products page
    ├── about.html         # About Us page
    ├── blog.html          # Blog/News page
    └── contact.html       # Contact page

```

## 🚀 Pages Overview

### 1. **Home Page** (`index.html`)
- Hero section with company logo and call-to-action
- Features section (3 key benefits)
- Services showcase (3 main services)
- Products grid (4 featured products)
- Certifications and partners
- Call-to-action section
- Footer with links and contact info

### 2. **Services Page** (`pages/services.html`)
- 6 detailed service cards with:
  - Service icons
  - Descriptions
  - Feature lists
  - Call-to-action buttons

### 3. **Products Page** (`pages/products.html`)
- Filterable product grid (All, Industrial, Petroleum, Parts)
- 8 product cards with:
  - Product images
  - Categories
  - Descriptions
  - Product codes
  - Quote request buttons
- Pagination

### 4. **About Us Page** (`pages/about.html`)
- Company overview with statistics
- Vision, Mission, and Values
- Why Choose Us section
- Team members showcase
- Partners logos

### 5. **Blog/News Page** (`pages/blog.html`)
- Blog post listings with images
- Sidebar with:
  - Search functionality
  - Categories
  - Recent posts
  - Tags
- Pagination

### 6. **Contact Page** (`pages/contact.html`)
- Contact information cards
- Contact form with validation
- Google Maps integration
- Working hours
- Social media links
- FAQ accordion

## 🎨 Color Palette

```css
Primary Color:    #008B8B (Dark Cyan/Petrol)
Primary Light:    #20B2AA (Light Sea Green)
Primary Dark:     #006666 (Darker Teal)
Accent Color:     #00CED1 (Dark Turquoise)
Secondary:        #ffffff (White)
Dark:             #1a1a1a (Near Black)
Gray:             #6c757d (Medium Gray)
Light Gray:       #f8f9fa (Very Light Gray)
```

## 📸 Required Images

You'll need to add the following images to the `images/` folder:

### Logo & Branding
- `logo.png` - Company logo (transparent background, ~200x50px)

### Hero & Headers
- `hero-bg.jpg` - Hero background (1920x1080px, industrial/petroleum theme)
- `page-header.jpg` - Page header background (1920x600px)

### Services (6 images)
- `service-1.jpg` to `service-6.jpg` (800x600px each)
  - Industrial services
  - Petroleum services
  - Engineering consultation
  - Training & development
  - Project management
  - Safety & security

### Products (8 images)
- `product-1.jpg` to `product-8.jpg` (600x600px each)
  - Industrial equipment
  - Petroleum tools
  - Spare parts
  - Integrated systems

### Certifications & Partners (12 images)
- `cert-1.png` to `cert-6.png` (200x100px, transparent background)
- `partner-1.png` to `partner-6.png` (200x100px, transparent background)

### About Us
- `about-main.jpg` (1200x800px, company/team photo)
- `team-1.jpg` to `team-4.jpg` (400x500px, professional headshots)

### Blog
- `blog-1.jpg` to `blog-4.jpg` (800x500px)
- `blog-thumb-1.jpg` to `blog-thumb-3.jpg` (150x150px)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styles with CSS variables
- **JavaScript (ES6+)**: Interactive features
- **Bootstrap 5.3.2**: Responsive grid and components
- **Bootstrap Icons**: Icon library
- **Google Fonts**: Tajawal font family (Arabic support)

## ✨ Key Features

### Performance
- Lazy loading for images
- Optimized CSS with CSS variables
- Minimal JavaScript for fast loading
- Debounced scroll events

### Interactivity
- Smooth scroll navigation
- Animated elements on scroll
- Hover effects and transitions
- Form validation
- Product filtering
- Back-to-top button
- Mobile-friendly navigation

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Proper heading hierarchy
- Alt text for images

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

```css
Mobile:    < 576px
Tablet:    576px - 991px
Desktop:   992px - 1199px
Large:     ≥ 1200px
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Add images** to the `images/` folder (see Required Images section)
3. **Open** `index.html` in a web browser
4. **Customize** content, colors, and images as needed

## 🎯 Customization Guide

### Changing Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #008B8B;
    --primary-light: #20B2AA;
    --primary-dark: #006666;
    /* ... other colors */
}
```

### Adding/Removing Sections
Each section is clearly commented in the HTML files. Simply copy/paste or remove sections as needed.

### Modifying Content
- Update text content directly in HTML files
- Replace placeholder images with your own
- Modify links in navigation and footer

## 📋 Form Integration

The contact form in `pages/contact.html` includes client-side validation. To make it functional:

1. Add a backend endpoint (PHP, Node.js, etc.)
2. Update the form action attribute
3. Or integrate with services like Formspree, EmailJS, etc.

## 🔧 JavaScript Features

- **Smooth Scrolling**: Automatic smooth scroll for anchor links
- **Navbar Scroll Effect**: Shadow appears on scroll
- **Lazy Loading**: Images load as they enter viewport
- **Animate on Scroll**: Elements fade in when visible
- **Form Validation**: Bootstrap validation for contact form
- **Back to Top**: Floating button appears on scroll
- **Mobile Menu**: Auto-close on link click

## 📝 SEO Best Practices

✅ Proper title tags on all pages  
✅ Meta descriptions  
✅ Semantic HTML5 elements  
✅ Heading hierarchy (H1-H6)  
✅ Alt text for images  
✅ Clean URL structure  
✅ Fast loading times  
✅ Mobile-friendly design  

## 🎨 Design Principles

1. **Visual Hierarchy**: Clear distinction between sections
2. **Consistency**: Uniform spacing, colors, and typography
3. **Whitespace**: Ample breathing room for content
4. **Contrast**: Readable text with proper color contrast
5. **Modern Aesthetics**: Gradients, shadows, and smooth animations

## 📞 Support

For questions or customization help, refer to:
- Bootstrap 5 Documentation: https://getbootstrap.com/docs/5.3/
- Bootstrap Icons: https://icons.getbootstrap.com/
- Google Fonts: https://fonts.google.com/

## 📄 License

This template is free to use for personal and commercial projects.

## 🎉 Credits

- **Bootstrap 5**: UI Framework
- **Bootstrap Icons**: Icon library
- **Google Fonts**: Tajawal font family
- **Design Inspiration**: Petrolift.com

---

**Built with ❤️ following modern web development best practices**
