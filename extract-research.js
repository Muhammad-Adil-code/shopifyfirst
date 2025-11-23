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

// 2. Extract Research Section
// Search for unique text in this section
const marker = "Harvard, Yale";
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
    console.error('❌ Could not isolate Research section tags');
    process.exit(1);
}

const sectionHtml = html.substring(sectionStart, sectionEnd);

// 3. Combine and Save
const finalContent = mediaQueryStyles + sectionHtml;
const outputFile = path.join(__dirname, 'shopify-research.html');

fs.writeFileSync(outputFile, finalContent, 'utf8');
console.log('✅ Extracted Research section to shopify-research.html');
console.log('📍 File location:', outputFile);
