/**
 * Simple Build Script for Portfolio Website
 * Minifies CSS and JavaScript files for production
 */

const fs = require('fs');
const path = require('path');

class BuildOptimizer {
  constructor() {
    this.sourceDir = './';
    this.buildDir = './dist';
    this.cssFiles = [
      'css/main.css',
      'css/animations.css',
      'css/responsive.css',
      'css/touch-optimizations.css',
      'css/accessibility.css',
      'css/performance.css'
    ];
    this.jsFiles = [
      'js/utils.js',
      'js/accessibility.js',
      'js/responsive.js',
      'js/performance.js',
      'js/animations.js',
      'js/projects.js',
      'js/certifications.js',
      'js/contact.js',
      'js/main.js',
      'js/performance-monitor.js'
    ];
  }
  
  async build() {
    console.log('🚀 Starting build process...');
    
    // Create build directory
    this.ensureDir(this.buildDir);
    
    // Copy HTML file
    await this.copyHTML();
    
    // Minify and combine CSS
    await this.buildCSS();
    
    // Minify and combine JavaScript
    await this.buildJS();
    
    // Copy assets
    await this.copyAssets();
    
    // Copy service worker
    await this.copyServiceWorker();
    
    // Generate build report
    this.generateBuildReport();
    
    console.log('✅ Build completed successfully!');
  }
  
  ensureDir(dir) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
  
  async copyHTML() {
    console.log('📄 Processing HTML...');
    
    let html = fs.readFileSync('index.html', 'utf8');
    
    // Replace individual CSS files with combined file
    const cssLinks = this.cssFiles.map(file => 
      `    <link rel="stylesheet" href="${file}">`
    ).join('\n');
    
    html = html.replace(
      new RegExp(cssLinks.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
      '    <link rel="stylesheet" href="css/bundle.min.css">'
    );
    
    // Replace individual JS files with combined file
    const jsScripts = this.jsFiles.map(file => 
      `    <script src="${file}"></script>`
    ).join('\n');
    
    html = html.replace(
      new RegExp(jsScripts.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
      '    <script src="js/bundle.min.js"></script>'
    );
    
    // Minify HTML
    html = this.minifyHTML(html);
    
    fs.writeFileSync(path.join(this.buildDir, 'index.html'), html);
    console.log('✅ HTML processed');
  }
  
  async buildCSS() {
    console.log('🎨 Building CSS...');
    
    let combinedCSS = '';
    
    for (const file of this.cssFiles) {
      if (fs.existsSync(file)) {
        const css = fs.readFileSync(file, 'utf8');
        combinedCSS += `/* ${file} */\n${css}\n\n`;
      }
    }
    
    // Minify CSS
    const minifiedCSS = this.minifyCSS(combinedCSS);
    
    // Ensure CSS directory exists
    this.ensureDir(path.join(this.buildDir, 'css'));
    
    // Write minified CSS
    fs.writeFileSync(path.join(this.buildDir, 'css/bundle.min.css'), minifiedCSS);
    
    console.log(`✅ CSS built (${this.getFileSize(minifiedCSS)} KB)`);
  }
  
  async buildJS() {
    console.log('📜 Building JavaScript...');
    
    let combinedJS = '';
    
    for (const file of this.jsFiles) {
      if (fs.existsSync(file)) {
        const js = fs.readFileSync(file, 'utf8');
        combinedJS += `/* ${file} */\n${js}\n\n`;
      }
    }
    
    // Minify JavaScript
    const minifiedJS = this.minifyJS(combinedJS);
    
    // Ensure JS directory exists
    this.ensureDir(path.join(this.buildDir, 'js'));
    
    // Write minified JavaScript
    fs.writeFileSync(path.join(this.buildDir, 'js/bundle.min.js'), minifiedJS);
    
    console.log(`✅ JavaScript built (${this.getFileSize(minifiedJS)} KB)`);
  }
  
  async copyAssets() {
    console.log('📁 Copying assets...');
    
    const assetDirs = ['assets'];
    
    for (const dir of assetDirs) {
      if (fs.existsSync(dir)) {
        this.copyDirectory(dir, path.join(this.buildDir, dir));
      }
    }
    
    console.log('✅ Assets copied');
  }
  
  async copyServiceWorker() {
    console.log('⚙️ Copying service worker...');
    
    if (fs.existsSync('sw.js')) {
      let sw = fs.readFileSync('sw.js', 'utf8');
      
      // Update cache version for new build
      const timestamp = Date.now();
      sw = sw.replace(/portfolio-v[\d.]+/g, `portfolio-v${timestamp}`);
      sw = sw.replace(/portfolio-static-v[\d.]+/g, `portfolio-static-v${timestamp}`);
      sw = sw.replace(/portfolio-dynamic-v[\d.]+/g, `portfolio-dynamic-v${timestamp}`);
      
      fs.writeFileSync(path.join(this.buildDir, 'sw.js'), sw);
    }
    
    console.log('✅ Service worker copied');
  }
  
  copyDirectory(src, dest) {
    this.ensureDir(dest);
    
    const items = fs.readdirSync(src);
    
    for (const item of items) {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      
      if (fs.statSync(srcPath).isDirectory()) {
        this.copyDirectory(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
  
  minifyHTML(html) {
    return html
      .replace(/<!--[\s\S]*?-->/g, '') // Remove comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/>\s+</g, '><') // Remove whitespace between tags
      .trim();
  }
  
  minifyCSS(css) {
    return css
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/;\s*}/g, '}') // Remove unnecessary semicolons
      .replace(/\s*{\s*/g, '{') // Clean braces
      .replace(/}\s*/g, '}')
      .replace(/:\s*/g, ':')
      .replace(/;\s*/g, ';')
      .replace(/,\s*/g, ',')
      .trim();
  }
  
  minifyJS(js) {
    return js
      .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
      .replace(/\/\/.*$/gm, '') // Remove line comments
      .replace(/\s+/g, ' ') // Collapse whitespace
      .replace(/;\s*}/g, '}') // Clean up
      .replace(/\s*{\s*/g, '{')
      .replace(/}\s*/g, '}')
      .replace(/;\s*/g, ';')
      .replace(/,\s*/g, ',')
      .trim();
  }
  
  getFileSize(content) {
    return Math.round(Buffer.byteLength(content, 'utf8') / 1024);
  }
  
  generateBuildReport() {
    console.log('\n📊 Build Report:');
    console.log('================');
    
    const files = [
      'index.html',
      'css/bundle.min.css',
      'js/bundle.min.js',
      'sw.js'
    ];
    
    let totalSize = 0;
    
    for (const file of files) {
      const filePath = path.join(this.buildDir, file);
      if (fs.existsSync(filePath)) {
        const stats = fs.statSync(filePath);
        const sizeKB = Math.round(stats.size / 1024);
        totalSize += sizeKB;
        console.log(`${file}: ${sizeKB} KB`);
      }
    }
    
    console.log(`Total: ${totalSize} KB`);
    console.log('================\n');
  }
}

// Run build if called directly
if (require.main === module) {
  const builder = new BuildOptimizer();
  builder.build().catch(console.error);
}

module.exports = BuildOptimizer;