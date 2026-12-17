import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const imagesToCompress = [
  {
    input: join(__dirname, '../src/assets/images/IMG_7621.jpg'),
    output: join(__dirname, '../src/assets/images/IMG_7621.jpg'),
    maxWidth: 1200
  }
];

async function compressImages() {
  console.log('Starting image compression...\n');
  
  for (const image of imagesToCompress) {
    try {
      const metadata = await sharp(image.input).metadata();
      console.log(`Processing: ${image.input}`);
      console.log(`Original dimensions: ${metadata.width}x${metadata.height}`);
      
      if (metadata.width > image.maxWidth) {
        await sharp(image.input)
          .resize(image.maxWidth, null, {
            withoutEnlargement: true,
            fit: 'inside'
          })
          .jpeg({
            quality: 85,
            progressive: true,
            mozjpeg: true
          })
          .toFile(image.output + '.tmp');
        
        // Replace original with compressed version
        const fs = await import('fs');
        fs.unlinkSync(image.output);
        fs.renameSync(image.output + '.tmp', image.output);
        
        const newMetadata = await sharp(image.output).metadata();
        console.log(`New dimensions: ${newMetadata.width}x${newMetadata.height}`);
        console.log(`✓ Compressed successfully\n`);
      } else {
        console.log(`✓ Image already optimized (width: ${metadata.width}px)\n`);
      }
    } catch (error) {
      console.error(`✗ Error processing ${image.input}:`, error.message);
    }
  }
  
  console.log('Image compression complete!');
}

compressImages();
