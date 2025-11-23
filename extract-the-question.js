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

// 2. Extract The Question Section
// Search for unique text in this section
const marker = "What Causes Dementia";
const markerIndex = html.indexOf(marker);

if (markerIndex === -1) {
    console.error('❌ Could not find marker:', marker);
    process.exit(1);
}

// Find the opening <section> before the marker
const sectionStart = html.lastIndexOf('<section', markerIndex);

// Find the closing </section> after the marker
// This section might be long, so we need to find the matching closing tag.
// Since we are doing simple string parsing, we'll look for the next </section> 
// that is NOT inside a nested structure. 
// However, looking at the source, the sections are top-level siblings.
// So finding the next </section> after the marker should work, 
// UNLESS there are nested sections (which is rare for top-level page blocks).
// Let's verify if there are nested sections by looking for <section after the marker but before </section>.

const nextSectionStart = html.indexOf('<section', markerIndex);
let sectionEnd = html.indexOf('</section>', markerIndex);

// If there is another section start before the section end, it means we have a nested section 
// or we are looking at the wrong end tag.
// But usually these landing pages have flat section structures.
// Let's assume flat structure for now, but add a check.

if (nextSectionStart !== -1 && nextSectionStart < sectionEnd) {
    console.log('⚠️ Warning: Possible nested section detected. Using simple extraction.');
}

sectionEnd = sectionEnd + '</section>'.length;

if (sectionStart === -1 || sectionEnd === -1) {
    console.error('❌ Could not isolate The Question section tags');
    process.exit(1);
}

const sectionHtml = html.substring(sectionStart, sectionEnd);

// 3. Combine and Save
const finalContent = mediaQueryStyles + sectionHtml;
const outputFile = path.join(__dirname, 'shopify-the-question.html');

fs.writeFileSync(outputFile, finalContent, 'utf8');
console.log('✅ Extracted The Question section to shopify-the-question.html');
console.log('📍 File location:', outputFile);
