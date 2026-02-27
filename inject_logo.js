const fs = require('fs');
const path = require('path');

const rootDir = 'c:/Users/USER/Desktop/elixion-prime';
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

const oldHeaderLogo = '<a href="index.html" class="logo">Elixion<span>Prime</span></a>';
const newHeaderLogo = '<a href="index.html" class="logo" style="display:flex; align-items:center;"><img src="logo.png" alt="Elixion Prime Logo" style="height: 120px; width: auto;"></a>';

const oldFooterLogo = '<h4>Elixion Prime International Limited</h4>';
const newFooterLogo = '<img src="logo.png" alt="Elixion Prime Logo" style="height: 144px; width: auto; margin-bottom: 1rem;">';

htmlFiles.forEach(file => {
    let content = fs.readFileSync(path.join(rootDir, file), 'utf-8');
    let hasChanges = false;

    // Replace Header Logo
    if (content.includes(oldHeaderLogo)) {
        content = content.replace(oldHeaderLogo, newHeaderLogo);
        hasChanges = true;
    }

    // Replace Footer Logo (only in the first column where it makes sense)
    if (content.includes(oldFooterLogo)) {
        content = content.replace(oldFooterLogo, newFooterLogo);
        hasChanges = true;
    }

    if (hasChanges) {
        fs.writeFileSync(path.join(rootDir, file), content, 'utf-8');
        console.log(`Updated logos in ${file}`);
    }
});
