import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'fs';
import { join } from 'path';

const uploadsDir = '/home/ubuntu/.cursor/projects/agent-repos-tpeerdeke/uploads';
const outputDir = 'public/img';

// Ensure output directory exists
mkdirSync(outputDir, { recursive: true });

// Responsive sizes for different use cases
const heroSizes = [480, 800, 1280, 1920];
const regularSizes = [480, 800, 1280];
const smallSizes = [480, 800, 1086];

// Photos that need tight cropping (phone photos 13-29, food on stainless steel)
const phoneFoodPhotos = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29];

// Process a single photo at multiple sizes
async function processPhoto(num, sizes, name, options = {}) {
  const files = readdirSync(uploadsDir).filter(f => f.startsWith(`foto-${String(num).padStart(2, '0')}_`));
  if (!files.length) {
    console.log(`⚠️  Foto ${num} not found`);
    return;
  }
  
  const inputPath = join(uploadsDir, files[0]);
  let image = sharp(inputPath);
  
  // Get metadata
  const metadata = await image.metadata();
  
  // Apply straightening for photo 32 (rotate 8 degrees counter-clockwise)
  if (num === 32) {
    console.log(`  Straightening photo ${num} (-8 degrees)...`);
    image = image.rotate(-8, { background: { r: 255, g: 255, b: 255, alpha: 0 } });
  }
  
  // Apply tight cropping for phone food photos (13-29)
  if (phoneFoodPhotos.includes(num)) {
    console.log(`  Cropping phone photo ${num} tightly...`);
    // Crop 15% from edges to remove stainless steel background
    const cropLeft = Math.floor(metadata.width * 0.15);
    const cropTop = Math.floor(metadata.height * 0.15);
    const cropWidth = Math.floor(metadata.width * 0.70);
    const cropHeight = Math.floor(metadata.height * 0.70);
    image = image.extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight });
  }
  
  // Process each size
  for (const width of sizes) {
    const outputPath = join(outputDir, `${name}-${width}.webp`);
    await image
      .clone()
      .resize(width, null, { withoutEnlargement: true, fit: 'inside' })
      .webp({ quality: 85 })
      .toFile(outputPath);
  }
  
  console.log(`✓ ${name} (foto-${String(num).padStart(2, '0')}) → ${sizes.length} sizes`);
}

console.log('Processing photos for Eetcafé Den Hertog...\n');

// Hero images (landscape, desktop + mobile)
await processPhoto(5, heroSizes, 'hero');           // Facade, beautiful light
await processPhoto(9, heroSizes, 'hero-m');         // Interior, portrait for mobile

// Interior / atmosphere
await processPhoto(1, regularSizes, 'interieur-dressoir');  // Antique cabinet with mirror
await processPhoto(9, regularSizes, 'interieur-bank');      // Wooden bench, rustic
await processPhoto(7, regularSizes, 'toog');                // Bar with taps
await processPhoto(4, regularSizes, 'bediening');           // Server with plates

// Terrace & garden
await processPhoto(2, heroSizes, 'terras-blauw');     // Blue chairs, professional
await processPhoto(10, regularSizes, 'terras-tuin');  // Terrace corner with parasol
await processPhoto(13, regularSizes, 'tuin-gezien');  // Garden view from terrace
await processPhoto(31, regularSizes, 'tuin-breed');   // Lawn with play tower
await processPhoto(32, regularSizes, 'terras-gevel'); // Terrace with facade (straightened)

// Playground / kids
await processPhoto(12, regularSizes, 'speeltoren');     // Wooden play tower with slide
await processPhoto(11, regularSizes, 'dino');           // Inflatable dinosaur
await processPhoto(30, regularSizes, 'speeltuin');      // Garden with dinosaur & playhouse
await processPhoto(26, regularSizes, 'springkastelen'); // Two bouncy castles
await processPhoto(27, smallSizes, 'hindernisbaan');    // Obstacle course

// Food (professional)
await processPhoto(6, regularSizes, 'food-zalm');       // Salmon with fries
await processPhoto(3, regularSizes, 'food-gratinee');   // Gratin dish
await processPhoto(33, regularSizes, 'food-sliders');   // Mini burgers

// Food (phone photos, cropped)
await processPhoto(14, smallSizes, 'food-burger');      // Burger with onion rings
await processPhoto(15, smallSizes, 'food-hapjes');      // Snack platter
await processPhoto(16, smallSizes, 'food-kroketten');   // Croquettes
await processPhoto(17, smallSizes, 'food-kip');         // Grilled chicken
await processPhoto(18, smallSizes, 'food-vleeswaren');  // Charcuterie board
await processPhoto(19, smallSizes, 'food-platbrood');   // Flatbread
await processPhoto(20, smallSizes, 'food-stoofvlees');  // Flemish stew
await processPhoto(21, smallSizes, 'food-spareribs');   // Spare ribs
await processPhoto(22, smallSizes, 'food-salade-burrata'); // Summer salad
await processPhoto(23, smallSizes, 'food-kaas');        // Melted cheese
await processPhoto(24, smallSizes, 'food-brochette');   // Skewer
await processPhoto(25, smallSizes, 'food-garnaalkroket'); // Shrimp croquette salad

// Drinks & tea-room
await processPhoto(8, smallSizes, 'drinks-cocktail');   // Orange cocktail
await processPhoto(29, smallSizes, 'drinks-moscow');    // Moscow Mules
await processPhoto(28, smallSizes, 'tearoom');          // Coffee and pastry

// Contact / exterior
await processPhoto(5, regularSizes, 'gevel');           // Facade
await processPhoto(34, smallSizes, 'poster');           // Entrance poster

console.log('\n✓ All photos processed successfully!');
console.log(`  Total: ${readdirSync(outputDir).length} files in public/img/`);
