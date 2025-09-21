// Complete image replacement script
// Run this in browser console on each page

const imageReplacements = {
    // Author avatars
    'img/people/img1.jpg': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    'img/people/img2.jpg': 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=200&h=200&fit=crop&crop=face',
    'img/people/img3.jpg': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    
    // Property images
    'img/ck/Home/105.jpg': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
    'img/ck/Home/106.jpg': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
    'img/ck/Home/107.jpg': 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
    'img/ck/Home/108.jpg': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop',
    'img/ck/Home/109.jpg': 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
    'img/ck/Home/110.jpg': 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
    'img/ck/Home/111.jpg': 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&h=300&fit=crop',
    'img/ck/Home/112.jpg': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    'img/ck/Home/113.jpg': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop',
    'img/ck/Home/114.jpg': 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=400&h=300&fit=crop',
    'img/ck/Home/115.jpg': 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=400&h=300&fit=crop',
    'img/ck/Home/116.jpg': 'https://images.unsplash.com/photo-1600607688618-c12fed6c6b2e?w=400&h=300&fit=crop',
    'img/ck/Home/117.jpg': 'https://images.unsplash.com/photo-1600607688960-e095d9d6c5d3?w=400&h=300&fit=crop',
    
    // About page images
    'img/ck/about/201.jpg': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop',
    'img/ck/about/202.jpg': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
    'img/ck/about/203.jpg': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=200&fit=crop',
    
    // Logo
    'img/newLogo/TransparentBackground.png': 'https://via.placeholder.com/150x80/ff6b6b/white?text=PREMIUM+REAL+ESTATE'
};

// Update all images
document.querySelectorAll('img').forEach(img => {
    const src = img.src || img.getAttribute('src');
    if (src) {
        // Check for exact matches
        Object.keys(imageReplacements).forEach(oldSrc => {
            if (src.includes(oldSrc)) {
                img.src = imageReplacements[oldSrc];
                console.log(`Updated: ${oldSrc} -> ${imageReplacements[oldSrc]}`);
            }
        });
        
        // Update any remaining local images with generic placeholders
        if (src.includes('img/') && !src.includes('http')) {
            if (src.includes('people')) {
                img.src = `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face`;
            } else if (src.includes('ck/')) {
                img.src = `https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop`;
            }
        }
    }
});

console.log('All images updated successfully!');