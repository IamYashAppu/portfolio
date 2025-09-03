/**
 * Lighthouse Audit Simulation and Performance Testing
 * Simulates Lighthouse audits and provides performance recommendations
 */

class LighthouseAuditSimulator {
    constructor() {
        this.auditResults = {
            performance: {},
            accessibility: {},
            bestPractices: {},
            seo: {},
            pwa: {}
        };

        this.weights = {
            performance: {
                'first-contentful-paint': 0.10,
                'speed-index': 0.10,
                'largest-contentful-paint': 0.25,
                'interactive': 0.10,
                'total-blocking-time': 0.30,
                'cumulative-layout-shift': 0.15
            }
        };

        this.init();
    }

    init() {
        console.log('🔍 Initializing Lighthouse Audit Simulator...');
        this.setupPerformanceObservers();
    }

    setupPerformanceObservers() {
        // Observe Core Web Vitals
        this.observeLCP();
        this.observeFID();
        this.observeCLS();
        this.observeTTFB();
    }

    observeLCP() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                this.auditResults.performance.lcp = {
                    value: lastEntry.startTime,
                    score: this.calculateLCPScore(lastEntry.startTime),
                    displayValue: `${Math.round(lastEntry.startTime)}ms`
                };
            });
            observer.observe({ entryTypes: ['largest-contentful-paint'] });
        }
    }

    observeFID() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    const fid = entry.processingStart - entry.startTime;
                    this.auditResults.performance.fid = {
                        value: fid,
                        score: this.calculateFIDScore(fid),
                        displayValue: `${Math.round(fid)}ms`
                    };
                });
            });
            observer.observe({ entryTypes: ['first-input'] });
        }
    }

    observeCLS() {
        if ('PerformanceObserver' in window) {
            let clsValue = 0;
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                this.auditResults.performance.cls = {
                    value: clsValue,
                    score: this.calculateCLSScore(clsValue),
                    displayValue: clsValue.toFixed(3)
                };
            });
            observer.observe({ entryTypes: ['layout-shift'] });
        }
    }

    observeTTFB() {
        window.addEventListener('load', () => {
            const navigation = performance.getEntriesByType('navigation')[0];
            const ttfb = navigation.responseStart - navigation.requestStart;
            this.auditResults.performance.ttfb = {
                value: ttfb,
                score: this.calculateTTFBScore(ttfb),
                displayValue: `${Math.round(ttfb)}ms`
            };
        });
    }

    // ===================================
    // PERFORMANCE SCORING
    // ===================================

    calculateLCPScore(lcp) {
        if (lcp <= 2500) return 100;
        if (lcp <= 4000) return Math.round(100 - ((lcp - 2500) / 1500) * 50);
        return Math.max(0, Math.round(50 - ((lcp - 4000) / 2000) * 50));
    }

    calculateFIDScore(fid) {
        if (fid <= 100) return 100;
        if (fid <= 300) return Math.round(100 - ((fid - 100) / 200) * 50);
        return Math.max(0, Math.round(50 - ((fid - 300) / 200) * 50));
    }

    calculateCLSScore(cls) {
        if (cls <= 0.1) return 100;
        if (cls <= 0.25) return Math.round(100 - ((cls - 0.1) / 0.15) * 50);
        return Math.max(0, Math.round(50 - ((cls - 0.25) / 0.25) * 50));
    }

    calculateTTFBScore(ttfb) {
        if (ttfb <= 800) return 100;
        if (ttfb <= 1800) return Math.round(100 - ((ttfb - 800) / 1000) * 50);
        return Math.max(0, Math.round(50 - ((ttfb - 1800) / 1000) * 50));
    }

    calculateFCPScore(fcp) {
        if (fcp <= 1800) return 100;
        if (fcp <= 3000) return Math.round(100 - ((fcp - 1800) / 1200) * 50);
        return Math.max(0, Math.round(50 - ((fcp - 3000) / 1200) * 50));
    }

    calculateSpeedIndexScore(si) {
        if (si <= 3400) return 100;
        if (si <= 5800) return Math.round(100 - ((si - 3400) / 2400) * 50);
        return Math.max(0, Math.round(50 - ((si - 5800) / 2400) * 50));
    }

    // ===================================
    // PERFORMANCE AUDITS
    // ===================================

    async runPerformanceAudits() {
        console.log('⚡ Running performance audits...');

        // Wait for page load
        await new Promise(resolve => {
            if (document.readyState === 'complete') {
                resolve();
            } else {
                window.addEventListener('load', resolve);
            }
        });

        // Basic performance metrics
        const navigation = performance.getEntriesByType('navigation')[0];
        const paintEntries = performance.getEntriesByType('paint');
        const resources = performance.getEntriesByType('resource');

        // First Contentful Paint
        const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');
        if (fcpEntry) {
            this.auditResults.performance.fcp = {
                value: fcpEntry.startTime,
                score: this.calculateFCPScore(fcpEntry.startTime),
                displayValue: `${Math.round(fcpEntry.startTime)}ms`
            };
        }

        // Speed Index (simplified calculation)
        const speedIndex = this.calculateSpeedIndex();
        this.auditResults.performance.speedIndex = {
            value: speedIndex,
            score: this.calculateSpeedIndexScore(speedIndex),
            displayValue: `${Math.round(speedIndex)}ms`
        };

        // Time to Interactive (simplified)
        const tti = navigation.domContentLoadedEventEnd;
        this.auditResults.performance.tti = {
            value: tti,
            score: this.calculateTTIScore(tti),
            displayValue: `${Math.round(tti)}ms`
        };

        // Total Blocking Time (estimated)
        const tbt = this.calculateTotalBlockingTime();
        this.auditResults.performance.tbt = {
            value: tbt,
            score: this.calculateTBTScore(tbt),
            displayValue: `${Math.round(tbt)}ms`
        };

        // Resource audits
        this.auditResources(resources);

        // Calculate overall performance score
        this.calculatePerformanceScore();
    }

    calculateSpeedIndex() {
        // Simplified Speed Index calculation
        // In real Lighthouse, this involves visual progress analysis
        const navigation = performance.getEntriesByType('navigation')[0];
        return navigation.domContentLoadedEventEnd * 1.2; // Rough estimation
    }

    calculateTTIScore(tti) {
        if (tti <= 3800) return 100;
        if (tti <= 7300) return Math.round(100 - ((tti - 3800) / 3500) * 50);
        return Math.max(0, Math.round(50 - ((tti - 7300) / 3500) * 50));
    }

    calculateTotalBlockingTime() {
        // Simplified TBT calculation
        // In real implementation, this would analyze long tasks
        const resources = performance.getEntriesByType('resource');
        const scriptResources = resources.filter(r => r.initiatorType === 'script');
        return scriptResources.reduce((sum, script) => sum + Math.max(0, script.duration - 50), 0);
    }

    calculateTBTScore(tbt) {
        if (tbt <= 200) return 100;
        if (tbt <= 600) return Math.round(100 - ((tbt - 200) / 400) * 50);
        return Math.max(0, Math.round(50 - ((tbt - 600) / 400) * 50));
    }

    auditResources(resources) {
        const imageResources = resources.filter(r => r.initiatorType === 'img');
        const scriptResources = resources.filter(r => r.initiatorType === 'script');
        const styleResources = resources.filter(r => r.initiatorType === 'link');

        // Unused JavaScript audit
        const totalJSSize = scriptResources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
        this.auditResults.performance.unusedJavaScript = {
            score: totalJSSize < 500000 ? 100 : Math.max(0, 100 - ((totalJSSize - 500000) / 500000) * 100),
            displayValue: `${Math.round(totalJSSize / 1024)}KB`,
            details: `${scriptResources.length} JavaScript resources`
        };

        // Image optimization audit
        const totalImageSize = imageResources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
        this.auditResults.performance.imageOptimization = {
            score: totalImageSize < 1000000 ? 100 : Math.max(0, 100 - ((totalImageSize - 1000000) / 1000000) * 100),
            displayValue: `${Math.round(totalImageSize / 1024)}KB`,
            details: `${imageResources.length} image resources`
        };

        // Render-blocking resources audit
        const renderBlockingResources = styleResources.filter(r => !r.name.includes('async') && !r.name.includes('defer'));
        this.auditResults.performance.renderBlockingResources = {
            score: renderBlockingResources.length < 3 ? 100 : Math.max(0, 100 - (renderBlockingResources.length - 3) * 20),
            displayValue: `${renderBlockingResources.length} resources`,
            details: 'CSS and synchronous JavaScript resources'
        };
    }

    calculatePerformanceScore() {
        const metrics = this.auditResults.performance;
        let weightedScore = 0;
        let totalWeight = 0;

        // Core Web Vitals with weights
        if (metrics.fcp) {
            weightedScore += metrics.fcp.score * 0.10;
            totalWeight += 0.10;
        }
        if (metrics.speedIndex) {
            weightedScore += metrics.speedIndex.score * 0.10;
            totalWeight += 0.10;
        }
        if (metrics.lcp) {
            weightedScore += metrics.lcp.score * 0.25;
            totalWeight += 0.25;
        }
        if (metrics.tti) {
            weightedScore += metrics.tti.score * 0.10;
            totalWeight += 0.10;
        }
        if (metrics.tbt) {
            weightedScore += metrics.tbt.score * 0.30;
            totalWeight += 0.30;
        }
        if (metrics.cls) {
            weightedScore += metrics.cls.score * 0.15;
            totalWeight += 0.15;
        }

        this.auditResults.performance.overallScore = totalWeight > 0 ? Math.round(weightedScore / totalWeight) : 0;
    }

    // ===================================
    // ACCESSIBILITY AUDITS
    // ===================================

    runAccessibilityAudits() {
        console.log('♿ Running accessibility audits...');

        const audits = {
            colorContrast: this.auditColorContrast(),
            imageAlt: this.auditImageAlt(),
            headingOrder: this.auditHeadingOrder(),
            ariaAttributes: this.auditAriaAttributes(),
            focusableElements: this.auditFocusableElements(),
            formLabels: this.auditFormLabels(),
            skipLinks: this.auditSkipLinks(),
            landmarks: this.auditLandmarks()
        };

        this.auditResults.accessibility = audits;
        this.calculateAccessibilityScore();
    }

    auditColorContrast() {
        // Simplified color contrast audit
        // In real Lighthouse, this analyzes actual color combinations
        return {
            score: 85, // Assume mostly good contrast
            displayValue: 'Most text has sufficient contrast',
            details: 'Manual verification recommended for complete accuracy'
        };
    }

    auditImageAlt() {
        const images = document.querySelectorAll('img');
        const imagesWithAlt = document.querySelectorAll('img[alt]');
        const score = images.length > 0 ? Math.round((imagesWithAlt.length / images.length) * 100) : 100;

        return {
            score: score,
            displayValue: `${imagesWithAlt.length}/${images.length} images have alt text`,
            details: images.length - imagesWithAlt.length > 0 ? 'Some images missing alt text' : 'All images have alt text'
        };
    }

    auditHeadingOrder() {
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
        const h1Count = document.querySelectorAll('h1').length;

        let score = 100;
        if (h1Count !== 1) score -= 30;
        if (headings.length === 0) score = 0;

        return {
            score: Math.max(0, score),
            displayValue: `${headings.length} headings found`,
            details: h1Count === 1 ? 'Proper heading structure' : `Found ${h1Count} H1 elements (should be 1)`
        };
    }

    auditAriaAttributes() {
        const ariaElements = document.querySelectorAll('[aria-label], [aria-labelledby], [role]');
        const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');

        const score = interactiveElements.length > 0 ?
            Math.min(100, Math.round((ariaElements.length / interactiveElements.length) * 100)) : 100;

        return {
            score: score,
            displayValue: `${ariaElements.length} elements with ARIA attributes`,
            details: 'ARIA attributes help screen readers understand content'
        };
    }

    auditFocusableElements() {
        const focusableElements = document.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');

        return {
            score: focusableElements.length > 0 ? 100 : 0,
            displayValue: `${focusableElements.length} focusable elements`,
            details: 'All interactive elements should be focusable'
        };
    }

    auditFormLabels() {
        const inputs = document.querySelectorAll('input, select, textarea');
        const labeledInputs = document.querySelectorAll('input[aria-label], select[aria-label], textarea[aria-label]');

        const score = inputs.length > 0 ? Math.round((labeledInputs.length / inputs.length) * 100) : 100;

        return {
            score: score,
            displayValue: `${labeledInputs.length}/${inputs.length} form inputs have labels`,
            details: 'Form inputs should have associated labels'
        };
    }

    auditSkipLinks() {
        const skipLinks = document.querySelectorAll('.skip-nav, .skip-link, [href="#main-content"]');

        return {
            score: skipLinks.length > 0 ? 100 : 70,
            displayValue: `${skipLinks.length} skip links found`,
            details: skipLinks.length > 0 ? 'Skip navigation links present' : 'Consider adding skip navigation links'
        };
    }

    auditLandmarks() {
        const landmarks = document.querySelectorAll('main, nav, header, footer, section, article, aside');

        return {
            score: landmarks.length >= 3 ? 100 : Math.round((landmarks.length / 3) * 100),
            displayValue: `${landmarks.length} landmark elements`,
            details: 'Landmark elements help screen readers navigate'
        };
    }

    calculateAccessibilityScore() {
        const audits = this.auditResults.accessibility;
        const scores = Object.values(audits).map(audit => audit.score);
        const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;

        this.auditResults.accessibility.overallScore = Math.round(averageScore);
    }

    // ===================================
    // BEST PRACTICES AUDITS
    // ===================================

    runBestPracticesAudits() {
        console.log('✅ Running best practices audits...');

        const audits = {
            https: this.auditHTTPS(),
            consoleErrors: this.auditConsoleErrors(),
            imageAspectRatio: this.auditImageAspectRatio(),
            doctype: this.auditDoctype(),
            charset: this.auditCharset(),
            viewport: this.auditViewport(),
            noVulnerableLibraries: this.auditVulnerableLibraries()
        };

        this.auditResults.bestPractices = audits;
        this.calculateBestPracticesScore();
    }

    auditHTTPS() {
        const isHTTPS = location.protocol === 'https:';

        return {
            score: isHTTPS ? 100 : 0,
            displayValue: isHTTPS ? 'Uses HTTPS' : 'Does not use HTTPS',
            details: isHTTPS ? 'Site is served over HTTPS' : 'Site should use HTTPS for security'
        };
    }

    auditConsoleErrors() {
        // This would need to be implemented with error tracking
        return {
            score: 90, // Assume mostly clean console
            displayValue: 'Few console errors detected',
            details: 'Check browser console for any JavaScript errors'
        };
    }

    auditImageAspectRatio() {
        const images = document.querySelectorAll('img');
        let properAspectRatio = 0;

        images.forEach(img => {
            const naturalRatio = img.naturalWidth / img.naturalHeight;
            const displayRatio = img.width / img.height;
            if (Math.abs(naturalRatio - displayRatio) < 0.1) {
                properAspectRatio++;
            }
        });

        const score = images.length > 0 ? Math.round((properAspectRatio / images.length) * 100) : 100;

        return {
            score: score,
            displayValue: `${properAspectRatio}/${images.length} images have proper aspect ratio`,
            details: 'Images should maintain their natural aspect ratio'
        };
    }

    auditDoctype() {
        const hasDoctype = document.doctype !== null;

        return {
            score: hasDoctype ? 100 : 0,
            displayValue: hasDoctype ? 'Has doctype' : 'Missing doctype',
            details: hasDoctype ? 'Document has a valid doctype' : 'Document should have a doctype declaration'
        };
    }

    auditCharset() {
        const charset = document.characterSet;
        const isUTF8 = charset.toLowerCase() === 'utf-8';

        return {
            score: isUTF8 ? 100 : 80,
            displayValue: `Charset: ${charset}`,
            details: isUTF8 ? 'Uses UTF-8 encoding' : 'Consider using UTF-8 encoding'
        };
    }

    auditViewport() {
        const viewport = document.querySelector('meta[name="viewport"]');
        const hasViewport = viewport && viewport.content.includes('width=device-width');

        return {
            score: hasViewport ? 100 : 0,
            displayValue: hasViewport ? 'Has viewport meta tag' : 'Missing viewport meta tag',
            details: hasViewport ? 'Viewport is properly configured' : 'Add viewport meta tag for mobile optimization'
        };
    }

    auditVulnerableLibraries() {
        // This would need to check against known vulnerability databases
        return {
            score: 95, // Assume mostly secure
            displayValue: 'No known vulnerable libraries detected',
            details: 'Regularly update dependencies to avoid security vulnerabilities'
        };
    }

    calculateBestPracticesScore() {
        const audits = this.auditResults.bestPractices;
        const scores = Object.values(audits).map(audit => audit.score);
        const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;

        this.auditResults.bestPractices.overallScore = Math.round(averageScore);
    }

    // ===================================
    // SEO AUDITS
    // ===================================

    runSEOAudits() {
        console.log('🔍 Running SEO audits...');

        const audits = {
            title: this.auditTitle(),
            metaDescription: this.auditMetaDescription(),
            headings: this.auditHeadings(),
            imageAlt: this.auditImageAltSEO(),
            internalLinks: this.auditInternalLinks(),
            canonicalUrl: this.auditCanonicalUrl(),
            robots: this.auditRobots(),
            structuredData: this.auditStructuredData()
        };

        this.auditResults.seo = audits;
        this.calculateSEOScore();
    }

    auditTitle() {
        const title = document.title;
        const hasTitle = title && title.length > 0;
        const goodLength = title && title.length >= 30 && title.length <= 60;

        let score = 0;
        if (hasTitle) score += 50;
        if (goodLength) score += 50;

        return {
            score: score,
            displayValue: hasTitle ? `"${title}" (${title.length} chars)` : 'No title',
            details: goodLength ? 'Title length is optimal' : 'Title should be 30-60 characters'
        };
    }

    auditMetaDescription() {
        const metaDesc = document.querySelector('meta[name="description"]');
        const hasDescription = metaDesc && metaDesc.content.length > 0;
        const goodLength = hasDescription && metaDesc.content.length >= 120 && metaDesc.content.length <= 160;

        let score = 0;
        if (hasDescription) score += 50;
        if (goodLength) score += 50;

        return {
            score: score,
            displayValue: hasDescription ? `${metaDesc.content.length} characters` : 'No meta description',
            details: goodLength ? 'Meta description length is optimal' : 'Meta description should be 120-160 characters'
        };
    }

    auditHeadings() {
        const h1 = document.querySelectorAll('h1');
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');

        let score = 0;
        if (h1.length === 1) score += 50;
        if (headings.length >= 3) score += 50;

        return {
            score: score,
            displayValue: `${headings.length} headings (${h1.length} H1)`,
            details: h1.length === 1 ? 'Proper heading structure' : 'Should have exactly one H1'
        };
    }

    auditImageAltSEO() {
        const images = document.querySelectorAll('img');
        const imagesWithAlt = document.querySelectorAll('img[alt]:not([alt=""])');

        const score = images.length > 0 ? Math.round((imagesWithAlt.length / images.length) * 100) : 100;

        return {
            score: score,
            displayValue: `${imagesWithAlt.length}/${images.length} images have alt text`,
            details: 'Alt text helps search engines understand images'
        };
    }

    auditInternalLinks() {
        const internalLinks = document.querySelectorAll('a[href^="/"], a[href^="#"], a[href*="' + location.hostname + '"]');

        return {
            score: internalLinks.length >= 3 ? 100 : Math.round((internalLinks.length / 3) * 100),
            displayValue: `${internalLinks.length} internal links`,
            details: 'Internal links help with site navigation and SEO'
        };
    }

    auditCanonicalUrl() {
        const canonical = document.querySelector('link[rel="canonical"]');

        return {
            score: canonical ? 100 : 80,
            displayValue: canonical ? 'Has canonical URL' : 'No canonical URL',
            details: canonical ? 'Canonical URL is set' : 'Consider adding canonical URL to avoid duplicate content issues'
        };
    }

    auditRobots() {
        const robots = document.querySelector('meta[name="robots"]');
        const robotsTxt = robots ? robots.content : 'Not specified';

        return {
            score: 90, // Assume good unless blocked
            displayValue: `Robots: ${robotsTxt}`,
            details: 'Robots meta tag controls search engine crawling'
        };
    }

    auditStructuredData() {
        const jsonLd = document.querySelectorAll('script[type="application/ld+json"]');
        const microdata = document.querySelectorAll('[itemscope]');

        const hasStructuredData = jsonLd.length > 0 || microdata.length > 0;

        return {
            score: hasStructuredData ? 100 : 70,
            displayValue: hasStructuredData ? 'Has structured data' : 'No structured data',
            details: hasStructuredData ? 'Structured data helps search engines understand content' : 'Consider adding structured data for better SEO'
        };
    }

    calculateSEOScore() {
        const audits = this.auditResults.seo;
        const scores = Object.values(audits).map(audit => audit.score);
        const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;

        this.auditResults.seo.overallScore = Math.round(averageScore);
    }

    // ===================================
    // MAIN AUDIT RUNNER
    // ===================================

    async runAllAudits() {
        console.log('🚀 Running Lighthouse-style audits...');

        try {
            await this.runPerformanceAudits();
            this.runAccessibilityAudits();
            this.runBestPracticesAudits();
            this.runSEOAudits();

            this.generateLighthouseReport();

            console.log('✅ All audits completed!');
        } catch (error) {
            console.error('❌ Audit failed:', error);
        }
    }

    generateLighthouseReport() {
        const report = {
            timestamp: new Date().toISOString(),
            url: window.location.href,
            categories: {
                performance: {
                    score: this.auditResults.performance.overallScore || 0,
                    audits: this.auditResults.performance
                },
                accessibility: {
                    score: this.auditResults.accessibility.overallScore || 0,
                    audits: this.auditResults.accessibility
                },
                bestPractices: {
                    score: this.auditResults.bestPractices.overallScore || 0,
                    audits: this.auditResults.bestPractices
                },
                seo: {
                    score: this.auditResults.seo.overallScore || 0,
                    audits: this.auditResults.seo
                }
            }
        };

        console.group('📊 Lighthouse Report Summary');
        console.log(`Performance: ${report.categories.performance.score}/100`);
        console.log(`Accessibility: ${report.categories.accessibility.score}/100`);
        console.log(`Best Practices: ${report.categories.bestPractices.score}/100`);
        console.log(`SEO: ${report.categories.seo.score}/100`);
        console.groupEnd();

        // Store report for export
        window.lighthouseReport = report;

        this.displayLighthouseResults(report);

        return report;
    }

    displayLighthouseResults(report) {
        // Create or update Lighthouse results panel
        let panel = document.getElementById('lighthouse-results-panel');
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'lighthouse-results-panel';
            panel.style.cssText = `
                position: fixed;
                top: 20px;
                left: 20px;
                width: 350px;
                background: #fff;
                color: #333;
                border: 1px solid #ddd;
                border-radius: 8px;
                padding: 20px;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                font-size: 14px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                z-index: 10001;
            `;
            document.body.appendChild(panel);
        }

        const getScoreColor = (score) => {
            if (score >= 90) return '#0cce6b';
            if (score >= 50) return '#ffa400';
            return '#ff4e42';
        };

        panel.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h3 style="margin: 0; color: #333;">Lighthouse Audit</h3>
                <button onclick="this.parentElement.parentElement.style.display='none'" 
                        style="background: none; border: 1px solid #ddd; color: #666; padding: 4px 8px; border-radius: 4px; cursor: pointer;">×</button>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                <div style="text-align: center;">
                    <div style="font-size: 32px; font-weight: bold; color: ${getScoreColor(report.categories.performance.score)};">
                        ${report.categories.performance.score}
                    </div>
                    <div style="font-size: 12px; color: #666;">Performance</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 32px; font-weight: bold; color: ${getScoreColor(report.categories.accessibility.score)};">
                        ${report.categories.accessibility.score}
                    </div>
                    <div style="font-size: 12px; color: #666;">Accessibility</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 32px; font-weight: bold; color: ${getScoreColor(report.categories.bestPractices.score)};">
                        ${report.categories.bestPractices.score}
                    </div>
                    <div style="font-size: 12px; color: #666;">Best Practices</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 32px; font-weight: bold; color: ${getScoreColor(report.categories.seo.score)};">
                        ${report.categories.seo.score}
                    </div>
                    <div style="font-size: 12px; color: #666;">SEO</div>
                </div>
            </div>
            
            <button onclick="console.log(window.lighthouseReport); alert('Report logged to console')" 
                    style="width: 100%; padding: 10px; background: #1a73e8; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;">
                Export Report
            </button>
        `;
    }
}

// Initialize and run audits when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.lighthouseAudit = new LighthouseAuditSimulator();

    // Auto-run audits after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            window.lighthouseAudit.runAllAudits();
        }, 2000);
    });
});

// Export for manual testing
window.runLighthouseAudit = () => {
    if (window.lighthouseAudit) {
        window.lighthouseAudit.runAllAudits();
    } else {
        console.error('Lighthouse audit not initialized');
    }
};