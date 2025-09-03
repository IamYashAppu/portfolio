/**
 * Image Optimization Script
 * Generates responsive images and WebP versions
 */

const fs = require('fs');
const path = require('path');

class ImageOptimizer {
  constructor() {
    this.imageDir = './assets/images';
    this.outputDir = './assets/images/optimized';
    this.sizes = [480, 768, 1024, 1440, 1920];
    this.quality = 80;
  }
  
  async optimize() {
    console.log('🖼️  Starting image optimization...');
    
    if (!fs.existsSync(this.imageDir)) {
      console.log('❌ Images directory not found');
      return;
    }
    
    // Ensure output directory exists
    this.ensureDir(this.outputDir);
    
    const images = fs.readdirSync(this.imageDir)
      .filter(file => /\.(jpg|jpeg|png)$/i.test(file));
    
    if (images.length === 0) {
      console.log('ℹ️  No images found to optimize');
      return;
    }
    
    for (const image of images) {
      await this.processImage(image);
    }
    
    // Generate responsive image HTML snippets
    this.generateHTMLSnippets(images);
    
    console.log('✅ Image optimization completed!');
  }
  
  async processImage(filename) {
    console.log(`📸 Processing ${filename}...`);
    
    const inputPath = path.join(this.imageDir, filename);
    const baseName = path.parse(filename).name;
    const ext = path.parse(filename).ext;
    
    // Copy original
    const originalOutput = path.join(this.outputDir, filename);
    fs.copyFileSync(inputPath, originalOutput);
    
    // Generate responsive sizes (simulated - in real implementation use sharp or similar)
    for (const size of this.sizes) {
      const outputFilename = `${baseName}-${size}w${ext}`;
      const outputPath = path.join(this.outputDir, outputFilename);
      
      // For now, just copy the original (in production, you'd resize here)
      fs.copyFileSync(inputPath, outputPath);
      
      // Generate WebP version (simulated)
      const webpFilename = `${baseName}-${size}w.webp`;
      const webpPath = path.join(this.outputDir, webpFilename);
      
      // Simulate WebP creation (in production, convert to WebP here)
      fs.copyFileSync(inputPath, webpPath);
    }
    
    // Generate base WebP version
    const webpFilename = `${baseName}.webp`;
    const webpPath = path.join(this.outputDir, webpFilename);
    fs.copyFileSync(inputPath, webpPath);
    
    console.log(`✅ ${filename} processed`);
  }
  
  generateHTMLSnippets(images) {
    console.log('📝 Generating HTML snippets...');
    
    const snippets = images.map(image => {
      const baseName = path.parse(image).name;
      const ext = path.parse(image).ext;
      
      const srcset = this.sizes.map(size => 
        `assets/images/optimized/${baseName}-${size}w${ext} ${size}w`
      ).join(', ');
      
      const webpSrcset = this.sizes.map(size => 
        `assets/images/optimized/${baseName}-${size}w.webp ${size}w`
      ).join(', ');
      
      return `
<!-- Responsive image for ${image} -->
<picture>
  <source 
    srcset="${webpSrcset}"
    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    type="image/webp">
  <img 
    src="assets/images/optimized/${image}"
    srcset="${srcset}"
    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    alt="Description for ${baseName}"
    loading="lazy"
    width="1024"
    height="768">
</picture>`;
    }).join('\n\n');
    
    fs.writeFileSync('./image-snippets.html', snippets);
    console.log('✅ HTML snippets generated in image-snippets.html');
  }
  
  ensureDir(dir) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
}

// Instructions for real image optimization
console.log(`
📋 Image Optimization Instructions:

For production use, install image processing libraries:
npm install sharp imagemin imagemin-webp imagemin-mozjpeg imagemin-pngquant

Then replace the file copying with actual image processing:
- Use sharp for resizing images
- Use imagemin-webp for WebP conversion
- Use imagemin-mozjpeg for JPEG optimization
- Use imagemin-pngquant for PNG optimization

Example with sharp:
const sharp = require('sharp');

await sharp(inputPath)
  .resize(size)
  .jpeg({ quality: this.quality })
  .toFile(outputPath);

await sharp(inputPath)
  .resize(size)
  .webp({ quality: this.quality })
  .toFile(webpPath);
`);

// Run optimization if called directly
if (require.main === module) {
  const optimizer = new ImageOptimizer();
  optimizer.optimize().catch(console.error);
}

module.exports = ImageOptimizer;