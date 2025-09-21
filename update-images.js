// Quick script to update all remaining images with dummy URLs
// Run this in browser console on each page

// Update all remaining img tags with dummy images
document.querySelectorAll('img').forEach((img, index) => {
    const src = img.src;
    if (src.includes('img/people/') || src.includes('img/ck/')) {
        if (src.includes('people')) {
            img.src = `https://picsum.photos/200/200?random=person-${index}`;
        } else {
            img.src = `https://picsum.photos/400/300?random=property-${index}`;
        }
    }
});

console.log('All images updated with dummy URLs');