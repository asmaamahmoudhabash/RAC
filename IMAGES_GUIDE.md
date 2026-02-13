# Image Placeholder Guide

Since the image generation quota is exhausted, you'll need to add your own images to the `images/` folder.

## Quick Setup with Placeholder Services

You can use free placeholder image services temporarily:

### Option 1: Unsplash (High-quality photos)
```
https://source.unsplash.com/1920x1080/?industrial,factory
https://source.unsplash.com/800x600/?petroleum,oil
https://source.unsplash.com/600x600/?equipment,machinery
```

### Option 2: Placeholder.com
```
https://via.placeholder.com/1920x1080/008B8B/FFFFFF?text=Hero+Image
https://via.placeholder.com/800x600/20B2AA/FFFFFF?text=Service
```

### Option 3: Lorem Picsum
```
https://picsum.photos/1920/1080
https://picsum.photos/800/600
```

## Image Specifications

### Critical Images (Required for proper display)

1. **logo.png** (200x50px, transparent PNG)
   - Company logo
   - Transparent background
   - Petrol/teal colors recommended

2. **hero-bg.jpg** (1920x1080px)
   - Industrial/petroleum theme
   - High quality
   - Petrol/teal color tones

3. **page-header.jpg** (1920x600px)
   - Generic header background
   - Can be same as hero or different

### Service Images (800x600px)
- service-1.jpg - Industrial machinery
- service-2.jpg - Oil/petroleum equipment
- service-3.jpg - Engineers/consultation
- service-4.jpg - Training/education
- service-5.jpg - Project management
- service-6.jpg - Safety equipment

### Product Images (600x600px)
- product-1.jpg through product-8.jpg
- Industrial equipment and machinery
- Professional product photography style

### Certification Logos (200x100px, PNG)
- cert-1.png through cert-6.png
- ISO, quality certifications, etc.
- Transparent background

### Partner Logos (200x100px, PNG)
- partner-1.png through partner-6.png
- Company partner logos
- Transparent background

### About/Team Images
- about-main.jpg (1200x800px) - Company/facility photo
- team-1.jpg through team-4.jpg (400x500px) - Professional headshots

### Blog Images
- blog-1.jpg through blog-4.jpg (800x500px)
- blog-thumb-1.jpg through blog-thumb-3.jpg (150x150px)

## Temporary Solution

You can create a simple placeholder script to generate colored rectangles:

```html
<!-- Add this to your HTML temporarily -->
<script>
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            this.src = 'https://via.placeholder.com/800x600/008B8B/FFFFFF?text=' + 
                       encodeURIComponent(this.alt || 'Image');
        };
    });
});
</script>
```

## Recommended Free Image Sources

1. **Unsplash** - https://unsplash.com/
   - Search: "industrial", "petroleum", "factory", "machinery"

2. **Pexels** - https://pexels.com/
   - Search: "oil rig", "industrial equipment", "factory"

3. **Pixabay** - https://pixabay.com/
   - Search: "industry", "petroleum", "engineering"

4. **Freepik** - https://freepik.com/
   - Industrial vectors and photos (attribution required)

## Creating Your Own Logo

Use free tools like:
- **Canva** - https://canva.com/ (Free logo maker)
- **LogoMakr** - https://logomakr.com/
- **Hatchful** - https://hatchful.shopify.com/

Recommended specs:
- Size: 200x50px or 400x100px (2x for retina)
- Format: PNG with transparency
- Colors: Petrol/teal (#008B8B) and white

## Quick Image Setup Script

Create a folder structure and download images:

```bash
mkdir -p images
cd images

# Download placeholder images (example using curl)
curl -o logo.png "https://via.placeholder.com/200x50/008B8B/FFFFFF?text=LOGO"
curl -o hero-bg.jpg "https://source.unsplash.com/1920x1080/?industrial"
curl -o page-header.jpg "https://source.unsplash.com/1920x600/?factory"

# Services
for i in {1..6}; do
    curl -o "service-$i.jpg" "https://source.unsplash.com/800x600/?industrial,factory"
done

# Products
for i in {1..8}; do
    curl -o "product-$i.jpg" "https://source.unsplash.com/600x600/?equipment,machinery"
done
```

## Notes

- All images should be optimized for web (compressed)
- Use WebP format for better performance (optional)
- Ensure images are properly licensed for commercial use
- Add appropriate alt text for accessibility

---

Once you add real images, the website will look professional and complete!
