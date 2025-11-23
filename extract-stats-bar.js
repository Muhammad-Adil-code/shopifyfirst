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

// 2. Extract Stats Bar Section
// Search for "4M+" which is in the first stat
const marker = '4M+';
const markerIndex = html.indexOf(marker);

if (markerIndex === -1) {
    console.error('❌ Could not find marker:', marker);
    process.exit(1);
}

// Find the opening <section> before the marker
const sectionStart = html.lastIndexOf('<section', markerIndex);

// Find the closing </section> after the marker
// We need to be careful about nested sections, but looking at the HTML structure, 
// this section doesn't seem to have nested sections.
// However, to be safe, we can just look for the next </section> after the marker.
const sectionEnd = html.indexOf('</section>', markerIndex) + '</section>'.length;

if (sectionStart === -1 || sectionEnd === -1) {
    console.error('❌ Could not isolate Stats Bar section tags');
    process.exit(1);
}

const sectionHtml = html.substring(sectionStart, sectionEnd);

// 3. Combine and Save
const finalContent = mediaQueryStyles + sectionHtml;
const outputFile = path.join(__dirname, 'shopify-stats-bar.html');

fs.writeFileSync(outputFile, finalContent, 'utf8');
console.log('✅ Extracted Stats Bar to shopify-stats-bar.html');
console.log('📍 File location:', outputFile);
