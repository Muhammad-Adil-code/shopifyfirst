const fs = require('fs');
const path = require('path');
const juice = require('juice');

// Read the file we just made that has the <style> block
const htmlPath = path.join(__dirname, 'shopify-navbar-hero.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// Inline the CSS
const inlined = juice(html, {
    preserveMediaQueries: true, // Keep media queries in a <style> block (cannot be inlined)
    preserveFontFaces: true,
    removeStyleTags: true,      // Remove the original <style> tag after inlining
    webResources: {
        relativeTo: __dirname
    }
});

// Extract just the body content (remove html/head/body tags)
// We want to give the user just the section code
const bodyStart = inlined.indexOf('<body>');
const bodyEnd = inlined.indexOf('</body>');

let finalOutput = inlined;
if (bodyStart !== -1 && bodyEnd !== -1) {
    finalOutput = inlined.substring(bodyStart + 6, bodyEnd).trim();
}

// However, juice might leave some media queries in a <style> tag in the <head>.
// We need to grab that <style> tag if it exists and prepend it to our output
// because media queries CANNOT be inline styles.
const styleMatch = inlined.match(/<style[^>]*>[\s\S]*?<\/style>/gi);
let mediaQueryStyles = '';
if (styleMatch) {
    mediaQueryStyles = styleMatch.join('\n') + '\n\n';
}

// Combine media queries + inlined HTML
const finalContent = mediaQueryStyles + finalOutput;

const outputPath = path.join(__dirname, 'shopify-navbar-hero-final-inline.html');
fs.writeFileSync(outputPath, finalContent, 'utf8');

console.log('✅ Converted to inline CSS');
console.log('📍 File location:', outputPath);
