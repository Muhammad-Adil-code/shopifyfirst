# Navbar and Hero Section - Shopify Ready

## ✅ What Was Done

Successfully extracted the navbar and hero sections from `index.html` and bundled them with all necessary CSS styles into a single file: **`shopify-navbar-hero.html`**

### Files Created
- **`shopify-navbar-hero.html`** - Ready to paste into Shopify (12,397 characters)
  - Contains the complete navbar and hero HTML
  - Includes all CSS from `custom.css` in a `<style>` tag
  - Includes CTA button styles
  - All styles are scoped to this section

## 📋 How to Use in Shopify

### Option 1: Create a New Section
1. In your Shopify theme, create a new file: `sections/navbar-hero.liquid`
2. Copy the entire contents of `shopify-navbar-hero.html`
3. Paste into the new section file
4. Add the section to your template using: `{% section 'navbar-hero' %}`

### Option 2: Paste Directly
1. Open `shopify-navbar-hero.html`
2. Copy the entire contents
3. Paste directly into any Shopify page or template where you want the navbar and hero to appear

## 🎨 What's Included

### Navbar
- Logo
- Menu items (Benefits, Details, Why Buy from us)
- Contact phone number
- Social media icons (TikTok, Instagram, Facebook)
- Sticky behavior (using UIKit)

### Hero Section
- Main title: "World's Famous Brain-Boosting Formula Helps YOU"
- Subtitle with value proposition
- Product bottle image
- Benefit badges (Good Night's Sleep, Focus & Memory, Immune System)
- Certification badges (Third Party Tested, GMP, Gluten Free, Vegan, Made in USA)

### Styles
- All hero section background images and positioning
- Menu sticky behavior and active states
- Logo opacity controls
- Hero title text shadow
- Modal overlay styles
- Testimonial carousel animations
- All responsive breakpoints (@media queries)
- CTA button gradients and hover effects

## ⚠️ Important Notes

1. **Tailwind Classes**: The HTML still uses Tailwind utility classes (e.g., `sm:mb-12`, `lg:flex`). These will work if your Shopify theme has Tailwind CSS loaded. If not, you'll need to either:
   - Add Tailwind CSS to your theme
   - Or convert these classes to inline styles (let me know if you need help with this)

2. **Image Paths**: All image paths use relative URLs (e.g., `images/logo.png`). Make sure these images are uploaded to your Shopify theme's assets folder.

3. **UIKit Dependency**: The navbar uses UIKit's sticky functionality (`uk-sticky`). If your theme doesn't have UIKit, you may need to replace this with a different sticky solution.

4. **External Links**: Social media links point to the original URLs. Update these if needed.

## 🔄 Next Steps

If you need me to:
- Convert Tailwind classes to inline styles
- Extract additional sections (e.g., testimonials, footer)
- Create separate navbar and hero files
- Add Shopify Liquid variables for customization

Just let me know!
