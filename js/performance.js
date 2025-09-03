/**
 * Performance Optimization Module
 * Handles lazy loading, image optimization, and loading states
 */

class PerformanceOptimizer {
    constructor() {
        this.lazyImages = [];
        this.lazyElements = [];
        this.loadingStates = new Map();
        this.imageFormats = {
            webp: 'image/webp',
            jpeg: 'image/jpeg',
            png: 'image/png'
        };

        this.init();
    }

    init() {
        this.setupProgressiveEnhancement();
        this.setupIntersectionObserver();
        this.setupLazyLoading();
        this.optimizeImages();
        this.addLoadingStates();
        this.preloadCriticalResources();
        this.measurePerformance();

        // Check performance budgets after load
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.checkPerformanceBudgets();
            }, 1000);
        });
    }

    // ===================================
    // LAZY LOADING IMPLEMENTATION
    // ===================================

    setupIntersectionObserver() {
        // Check if Intersection Observer is supported
        if (!('IntersectionObserver' in window)) {
            // Fallback: load all images immediately
            this.loadAllImages();
            return;
        }

        // Create intersection observer for lazy loading
        this.imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                    this.imageObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        // Create observer for lazy elements (animations, etc.)
        this.elementObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadElement(entry.target);
                    this.elementObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '100px 0px',
            threshold: 0.1
        });
    }

    setupLazyLoading() {
        // Find all images with lazy loading attributes
        const lazyImages = document.querySelectorAll('img[data-src], img[loading="lazy"]');
        const lazyElements = document.querySelectorAll('[data-lazy]');

        lazyImages.forEach(img => {
            this.lazyImages.push(img);
            this.addImagePlaceholder(img);

            if (this.imageObserver) {
                this.imageObserver.observe(img);
            } else {
                this.loadImage(img);
            }
        });

        lazyElements.forEach(element => {
            this.lazyElements.push(element);

            if (this.elementObserver) {
                this.elementObserver.observe(element);
            } else {
                this.loadElement(element);
            }
        });
    }

    addImagePlaceholder(img) {
        // Add skeleton loading placeholder
        img.classList.add('lazy-loading');

        // Create placeholder with skeleton animation
        const placeholder = document.createElement('div');
        placeholder.className = 'image-placeholder skeleton';
        placeholder.style.width = img.getAttribute('width') || '100%';
        placeholder.style.height = img.getAttribute('height') || '200px';
        placeholder.style.borderRadius = getComputedStyle(img).borderRadius || '8px';

        // Insert placeholder before image
        img.parentNode.insertBefore(placeholder, img);
        img.style.display = 'none';
    }

    loadImage(img) {
        return new Promise((resolve, reject) => {
            const placeholder = img.previousElementSibling;

            // Create new image to test loading
            const imageLoader = new Image();

            imageLoader.onload = () => {
                // Image loaded successfully
                img.src = imageLoader.src;
                img.classList.remove('lazy-loading');
                img.classList.add('lazy-loaded');
                img.style.display = '';

                // Remove placeholder with fade animation
                if (placeholder && placeholder.classList.contains('image-placeholder')) {
                    placeholder.style.opacity = '0';
                    setTimeout(() => {
                        if (placeholder.parentNode) {
                            placeholder.parentNode.removeChild(placeholder);
                        }
                    }, 300);
                }

                // Add fade-in animation
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 10);

                resolve(img);
            };

            imageLoader.onerror = () => {
                // Image failed to load
                img.classList.add('lazy-error');
                if (placeholder && placeholder.classList.contains('image-placeholder')) {
                    placeholder.textContent = 'Failed to load image';
                    placeholder.classList.add('error-placeholder');
                }
                reject(new Error('Image failed to load'));
            };

            // Start loading the image
            const src = img.getAttribute('data-src') || img.src;
            imageLoader.src = this.getOptimizedImageSrc(src);
        });
    }

    loadElement(element) {
        element.classList.add('lazy-loaded');
        element.removeAttribute('data-lazy');

        // Trigger any custom loading behavior
        const loadEvent = new CustomEvent('lazyLoaded', { detail: { element } });
        element.dispatchEvent(loadEvent);
    }

    loadAllImages() {
        // Fallback for browsers without Intersection Observer
        this.lazyImages.forEach(img => this.loadImage(img));
    }

    // ===================================
    // IMAGE OPTIMIZATION
    // ===================================

    getOptimizedImageSrc(originalSrc) {
        // Get device pixel ratio for responsive images
        const dpr = window.devicePixelRatio || 1;

        // Check if browser supports WebP
        if (this.supportsWebP()) {
            return this.convertToWebP(originalSrc, dpr);
        }

        return this.getResponsiveImageSrc(originalSrc, dpr);
    }

    supportsWebP() {
        // Check WebP support
        if (this.webpSupport !== undefined) {
            return this.webpSupport;
        }

        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;

        this.webpSupport = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
        return this.webpSupport;
    }

    convertToWebP(src, dpr = 1) {
        // Simple WebP conversion with responsive sizing
        if (src.includes('.jpg') || src.includes('.jpeg') || src.includes('.png')) {
            const baseName = src.replace(/\.(jpg|jpeg|png)$/i, '');

            // Add DPR suffix for high-density displays
            if (dpr > 1) {
                return `${baseName}@${Math.ceil(dpr)}x.webp`;
            }

            return `${baseName}.webp`;
        }
        return src;
    }

    getResponsiveImageSrc(src, dpr = 1) {
        // Fallback for browsers without WebP support
        if (dpr > 1 && (src.includes('.jpg') || src.includes('.jpeg') || src.includes('.png'))) {
            const extension = src.match(/\.(jpg|jpeg|png)$/i)[0];
            const baseName = src.replace(/\.(jpg|jpeg|png)$/i, '');
            return `${baseName}@${Math.ceil(dpr)}x${extension}`;
        }
        return src;
    }

    // Compress images on the client side (for user uploads)
    compressImage(file, quality = 0.8, maxWidth = 1920, maxHeight = 1080) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                // Calculate new dimensions
                let { width, height } = img;

                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width *= ratio;
                    height *= ratio;
                }

                canvas.width = width;
                canvas.height = height;

                // Draw and compress
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob(resolve, 'image/jpeg', quality);
            };

            img.src = URL.createObjectURL(file);
        });
    }

    // Generate responsive image srcset
    generateSrcSet(baseSrc, sizes = [480, 768, 1024, 1440, 1920]) {
        const extension = baseSrc.match(/\.(jpg|jpeg|png|webp)$/i)?.[0] || '.jpg';
        const baseName = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, '');

        return sizes.map(size => `${baseName}-${size}w${extension} ${size}w`).join(', ');
    }

    // ===================================
    // LOADING STATES
    // ===================================

    addLoadingStates() {
        // Add loading states to sections
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            this.addSectionLoadingState(section);
        });

        // Add loading states to interactive elements
        const interactiveElements = document.querySelectorAll('button, .cta-button, .nav-link');

        interactiveElements.forEach(element => {
            this.addInteractiveLoadingState(element);
        });
    }

    addSectionLoadingState(section) {
        const sectionId = section.id;

        // Create skeleton content for section
        const skeletonContent = this.createSectionSkeleton(section);

        // Store original content
        const originalContent = section.innerHTML;

        // Show skeleton initially
        section.innerHTML = skeletonContent;
        section.classList.add('loading-skeleton');

        // Load section content after a delay (simulating async loading)
        setTimeout(() => {
            section.innerHTML = originalContent;
            section.classList.remove('loading-skeleton');
            section.classList.add('content-loaded');

            // Re-initialize lazy loading for this section
            this.setupLazyLoading();
        }, 100 + Math.random() * 200); // Staggered loading
    }

    createSectionSkeleton(section) {
        const sectionClass = section.className;

        if (sectionClass.includes('hero')) {
            return this.createHeroSkeleton();
        } else if (sectionClass.includes('about')) {
            return this.createAboutSkeleton();
        } else if (sectionClass.includes('skills')) {
            return this.createSkillsSkeleton();
        } else if (sectionClass.includes('projects')) {
            return this.createProjectsSkeleton();
        }

        return this.createGenericSkeleton();
    }

    createHeroSkeleton() {
        return `
      <div class="hero-container">
        <div class="hero-content">
          <div class="skeleton" style="height: 60px; margin-bottom: 20px; border-radius: 8px;"></div>
          <div class="skeleton" style="height: 30px; margin-bottom: 15px; width: 70%; border-radius: 8px;"></div>
          <div class="skeleton" style="height: 20px; margin-bottom: 30px; width: 80%; border-radius: 8px;"></div>
          <div style="display: flex; gap: 15px; justify-content: center;">
            <div class="skeleton" style="height: 45px; width: 150px; border-radius: 25px;"></div>
            <div class="skeleton" style="height: 45px; width: 150px; border-radius: 25px;"></div>
          </div>
        </div>
      </div>
    `;
    }

    createAboutSkeleton() {
        return `
      <div class="container">
        <div class="skeleton" style="height: 40px; width: 200px; margin: 0 auto 50px; border-radius: 8px;"></div>
        <div style="display: grid; grid-template-columns: 1fr; gap: 50px;">
          <div style="display: flex; justify-content: center;">
            <div class="skeleton" style="width: 280px; height: 280px; border-radius: 50%;"></div>
          </div>
          <div>
            <div class="skeleton" style="height: 25px; width: 150px; margin-bottom: 20px; border-radius: 8px;"></div>
            <div class="skeleton" style="height: 100px; margin-bottom: 30px; border-radius: 8px;"></div>
            <div class="skeleton" style="height: 25px; width: 120px; margin-bottom: 20px; border-radius: 8px;"></div>
            <div class="skeleton" style="height: 80px; border-radius: 8px;"></div>
          </div>
        </div>
      </div>
    `;
    }

    createSkillsSkeleton() {
        return `
      <div class="container">
        <div class="skeleton" style="height: 40px; width: 250px; margin: 0 auto 50px; border-radius: 8px;"></div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;">
          ${Array(6).fill().map(() => `
            <div>
              <div class="skeleton" style="height: 30px; width: 200px; margin-bottom: 20px; border-radius: 8px;"></div>
              ${Array(3).fill().map(() => `
                <div style="margin-bottom: 15px;">
                  <div class="skeleton" style="height: 20px; margin-bottom: 8px; border-radius: 8px;"></div>
                  <div class="skeleton" style="height: 8px; border-radius: 4px;"></div>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;
    }

    createProjectsSkeleton() {
        return `
      <div class="container">
        <div class="skeleton" style="height: 40px; width: 300px; margin: 0 auto 50px; border-radius: 8px;"></div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px;">
          ${Array(4).fill().map(() => `
            <div style="background: rgba(255,255,255,0.02); padding: 20px; border-radius: 12px;">
              <div class="skeleton" style="height: 200px; margin-bottom: 20px; border-radius: 8px;"></div>
              <div class="skeleton" style="height: 25px; margin-bottom: 15px; border-radius: 8px;"></div>
              <div class="skeleton" style="height: 60px; margin-bottom: 15px; border-radius: 8px;"></div>
              <div style="display: flex; gap: 10px;">
                <div class="skeleton" style="height: 25px; width: 60px; border-radius: 15px;"></div>
                <div class="skeleton" style="height: 25px; width: 80px; border-radius: 15px;"></div>
                <div class="skeleton" style="height: 25px; width: 70px; border-radius: 15px;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    }

    createGenericSkeleton() {
        return `
      <div class="container">
        <div class="skeleton" style="height: 40px; width: 250px; margin: 0 auto 50px; border-radius: 8px;"></div>
        <div class="skeleton" style="height: 200px; margin-bottom: 20px; border-radius: 8px;"></div>
        <div class="skeleton" style="height: 100px; border-radius: 8px;"></div>
      </div>
    `;
    }

    addInteractiveLoadingState(element) {
        const originalClickHandler = element.onclick;

        element.addEventListener('click', (e) => {
            if (element.classList.contains('loading')) {
                e.preventDefault();
                return;
            }

            // Add loading state
            this.showLoadingState(element);

            // Simulate async operation
            setTimeout(() => {
                this.hideLoadingState(element);

                // Execute original handler
                if (originalClickHandler) {
                    originalClickHandler.call(element, e);
                }
            }, 300);
        });
    }

    showLoadingState(element) {
        element.classList.add('loading');
        element.disabled = true;

        const originalText = element.textContent;
        element.setAttribute('data-original-text', originalText);

        // Add loading spinner
        element.innerHTML = `
      <span class="loading-spinner"></span>
      <span style="margin-left: 8px;">Loading...</span>
    `;
    }

    hideLoadingState(element) {
        element.classList.remove('loading');
        element.disabled = false;

        const originalText = element.getAttribute('data-original-text');
        if (originalText) {
            element.textContent = originalText;
            element.removeAttribute('data-original-text');
        }
    }

    // ===================================
    // PRELOADING CRITICAL RESOURCES
    // ===================================

    preloadCriticalResources() {
        // Preload critical images
        const criticalImages = [
            'assets/images/profile.jpg',
            'assets/images/project1.jpg',
            'assets/images/project2.jpg'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });

        // Preload critical fonts
        const criticalFonts = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
        ];

        criticalFonts.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = href;
        });

        // Preload critical CSS and JS
        this.preloadCriticalAssets();

        // Setup resource hints
        this.setupResourceHints();
    }

    preloadCriticalAssets() {
        const criticalAssets = [
            { href: 'css/main.css', as: 'style' },
            { href: 'css/animations.css', as: 'style' },
            { href: 'js/main.js', as: 'script' },
            { href: 'js/animations.js', as: 'script' }
        ];

        criticalAssets.forEach(asset => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = asset.as;
            link.href = asset.href;
            document.head.appendChild(link);
        });
    }

    setupResourceHints() {
        // DNS prefetch for external resources
        const dnsPrefetchDomains = [
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com',
            'https://unpkg.com',
            'https://cdnjs.cloudflare.com'
        ];

        dnsPrefetchDomains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = domain;
            document.head.appendChild(link);
        });

        // Preconnect to critical domains
        const preconnectDomains = [
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com'
        ];

        preconnectDomains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = domain;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    // ===================================
    // PERFORMANCE MONITORING
    // ===================================

    measurePerformance() {
        if ('performance' in window) {
            // Measure loading performance
            window.addEventListener('load', () => {
                const perfData = performance.getEntriesByType('navigation')[0];

                console.log('Performance Metrics:', {
                    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                    loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                    totalLoadTime: perfData.loadEventEnd - perfData.fetchStart
                });
            });

            // Measure Core Web Vitals
            this.measureCoreWebVitals();
        }
    }

    measureCoreWebVitals() {
        // Largest Contentful Paint (LCP)
        if ('PerformanceObserver' in window) {
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP:', lastEntry.startTime);
            });

            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // First Input Delay (FID)
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    console.log('FID:', entry.processingStart - entry.startTime);
                });
            });

            fidObserver.observe({ entryTypes: ['first-input'] });
        }
    }

    // ===================================
    // PROGRESSIVE ENHANCEMENT
    // ===================================

    setupProgressiveEnhancement() {
        // Check for JavaScript support
        document.documentElement.classList.add('js-enabled');

        // Feature detection
        this.detectFeatures();

        // Setup critical CSS loading
        this.loadCriticalCSS();

        // Setup non-critical resource loading
        this.loadNonCriticalResources();

        // Setup service worker
        this.registerServiceWorker();
    }

    detectFeatures() {
        const features = {
            webp: this.supportsWebP(),
            intersectionObserver: 'IntersectionObserver' in window,
            serviceWorker: 'serviceWorker' in navigator,
            webGL: this.supportsWebGL(),
            touchEvents: 'ontouchstart' in window,
            reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        };

        // Add feature classes to document
        Object.entries(features).forEach(([feature, supported]) => {
            document.documentElement.classList.add(
                supported ? `supports-${feature}` : `no-${feature}`
            );
        });

        return features;
    }

    supportsWebGL() {
        try {
            const canvas = document.createElement('canvas');
            return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
        } catch (e) {
            return false;
        }
    }

    loadCriticalCSS() {
        // Load critical CSS inline for faster rendering
        const criticalCSS = `
      /* Critical CSS for above-the-fold content */
      body { margin: 0; font-family: 'Inter', sans-serif; }
      .header { position: fixed; top: 0; width: 100%; z-index: 1000; }
      .hero-section { min-height: 100vh; display: flex; align-items: center; }
      .loading-skeleton { animation: skeleton-loading 1.5s ease-in-out infinite alternate; }
      @keyframes skeleton-loading {
        0% { opacity: 0.6; }
        100% { opacity: 1; }
      }
    `;

        const style = document.createElement('style');
        style.textContent = criticalCSS;
        document.head.appendChild(style);
    }

    loadNonCriticalResources() {
        // Load non-critical CSS asynchronously
        const nonCriticalCSS = [
            'css/animations.css',
            'css/touch-optimizations.css'
        ];

        nonCriticalCSS.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.media = 'print';
            link.onload = () => { link.media = 'all'; };
            document.head.appendChild(link);
        });

        // Load non-critical JavaScript
        this.loadNonCriticalJS();
    }

    loadNonCriticalJS() {
        const nonCriticalJS = [
            'https://unpkg.com/aos@2.3.1/dist/aos.js',
            'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js'
        ];

        // Load after page load
        window.addEventListener('load', () => {
            nonCriticalJS.forEach(src => {
                const script = document.createElement('script');
                script.src = src;
                script.async = true;
                document.body.appendChild(script);
            });
        });
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', async () => {
                try {
                    const registration = await navigator.serviceWorker.register('/sw.js');
                    console.log('Service Worker registered:', registration);

                    // Handle updates
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                this.showUpdateNotification();
                            }
                        });
                    });
                } catch (error) {
                    console.log('Service Worker registration failed:', error);
                }
            });
        }
    }

    showUpdateNotification() {
        // Show update notification to user
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = `
      <div class="notification-content">
        <span>New version available!</span>
        <button onclick="window.location.reload()">Update</button>
        <button onclick="this.parentElement.parentElement.remove()">Later</button>
      </div>
    `;
        document.body.appendChild(notification);
    }

    // ===================================
    // RESOURCE MINIFICATION & COMPRESSION
    // ===================================

    minifyCSS(css) {
        return css
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/;\s*}/g, '}') // Remove unnecessary semicolons
            .replace(/\s*{\s*/g, '{') // Clean braces
            .replace(/}\s*/g, '}')
            .replace(/:\s*/g, ':')
            .replace(/;\s*/g, ';')
            .trim();
    }

    minifyJS(js) {
        return js
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
            .replace(/\/\/.*$/gm, '') // Remove line comments
            .replace(/\s+/g, ' ') // Collapse whitespace
            .replace(/;\s*}/g, '}') // Clean up
            .trim();
    }

    // ===================================
    // PERFORMANCE BUDGETS
    // ===================================

    checkPerformanceBudgets() {
        if ('performance' in window) {
            const navigation = performance.getEntriesByType('navigation')[0];
            const resources = performance.getEntriesByType('resource');

            const budgets = {
                totalPageSize: 2 * 1024 * 1024, // 2MB
                imageSize: 1 * 1024 * 1024, // 1MB
                jsSize: 500 * 1024, // 500KB
                cssSize: 200 * 1024, // 200KB
                loadTime: 3000 // 3 seconds
            };

            const actual = {
                totalPageSize: resources.reduce((sum, r) => sum + (r.transferSize || 0), 0),
                imageSize: resources.filter(r => r.initiatorType === 'img').reduce((sum, r) => sum + (r.transferSize || 0), 0),
                jsSize: resources.filter(r => r.initiatorType === 'script').reduce((sum, r) => sum + (r.transferSize || 0), 0),
                cssSize: resources.filter(r => r.initiatorType === 'link').reduce((sum, r) => sum + (r.transferSize || 0), 0),
                loadTime: navigation.loadEventEnd - navigation.fetchStart
            };

            console.log('Performance Budget Check:', {
                budgets,
                actual,
                withinBudget: {
                    totalPageSize: actual.totalPageSize <= budgets.totalPageSize,
                    imageSize: actual.imageSize <= budgets.imageSize,
                    jsSize: actual.jsSize <= budgets.jsSize,
                    cssSize: actual.cssSize <= budgets.cssSize,
                    loadTime: actual.loadTime <= budgets.loadTime
                }
            });
        }
    }

    // ===================================
    // PUBLIC API
    // ===================================

    // Force load all lazy content
    loadAll() {
        this.lazyImages.forEach(img => this.loadImage(img));
        this.lazyElements.forEach(element => this.loadElement(element));
    }

    // Add new lazy image
    addLazyImage(img) {
        this.lazyImages.push(img);
        this.addImagePlaceholder(img);

        if (this.imageObserver) {
            this.imageObserver.observe(img);
        } else {
            this.loadImage(img);
        }
    }

    // Get performance metrics
    getPerformanceMetrics() {
        if ('performance' in window) {
            const navigation = performance.getEntriesByType('navigation')[0];
            return {
                dns: navigation.domainLookupEnd - navigation.domainLookupStart,
                tcp: navigation.connectEnd - navigation.connectStart,
                request: navigation.responseStart - navigation.requestStart,
                response: navigation.responseEnd - navigation.responseStart,
                dom: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
                load: navigation.loadEventEnd - navigation.loadEventStart,
                total: navigation.loadEventEnd - navigation.fetchStart
            };
        }
        return null;
    }

    // Clean up observers
    destroy() {
        if (this.imageObserver) {
            this.imageObserver.disconnect();
        }

        if (this.elementObserver) {
            this.elementObserver.disconnect();
        }
    }
}

// Initialize performance optimizer when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.performanceOptimizer = new PerformanceOptimizer();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceOptimizer;
}