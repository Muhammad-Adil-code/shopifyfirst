const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'index-all-inline.html');
const html = fs.readFileSync(inputFile, 'utf8');

// 1. Extract Media Queries
const styleMatch = html.match(/<style[^>]*>[\s\S]*?<\/style>/gi);
let mediaQueryStyles = '';
if (styleMatch) {
    mediaQueryStyles = styleMatch.join('\n') + '\n\n';
}

// 2. Extract Featured On Section
// Search for "featured on" text
const marker = 'featured on';
const markerIndex = html.indexOf(marker);

if (markerIndex === -1) {
    console.error('❌ Could not find marker:', marker);
    process.exit(1);
}

// Find the opening <section> before the marker
const sectionStart = html.lastIndexOf('<section', markerIndex);

// Find the closing </section> after the marker
const sectionEnd = html.indexOf('</section>', markerIndex) + '</section>'.length;

if (sectionStart === -1 || sectionEnd === -1) {
    console.error('❌ Could not isolate Featured On section tags');
    process.exit(1);
}

const sectionHtml = html.substring(sectionStart, sectionEnd);

// 3. Combine and Save
const finalContent = mediaQueryStyles + sectionHtml;
const outputFile = path.join(__dirname, 'shopify-featured-on.html');

fs.writeFileSync(outputFile, finalContent, 'utf8');
console.log('✅ Extracted Featured On section to shopify-featured-on.html');
console.log('📍 File location:', outputFile);
