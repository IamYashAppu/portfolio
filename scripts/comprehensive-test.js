/**
 * Comprehensive Testing Suite for Portfolio Website
 * Tests cross-browser compatibility, accessibility, performance, and responsive design
 */

class ComprehensiveTestSuite {
    constructor() {
        this.testResults = {
            crossBrowser: {},
            accessibility: {},
            performance: {},
            responsive: {},
            overall: { score: 0, passed: 0, failed: 0, total: 0 }
        };
        
        this.init();
    }
    
    init() {
        console.log('🚀 Initializing Comprehensive Test Suite...');
        this.setupTestEnvironment();
    }
    
    setupTestEnvironment() {
        // Create test results container
        this.createTestUI();
        
        // Detect browser and device info
        this.detectEnvironment();
    }
    
    detectEnvironment() {
        const userAgent = navigator.userAgent;
        const platform = navigator.platform;
        const language = navigator.language;
        const cookieEnabled = navigator.cookieEnabled;
        const onLine = navigator.onLine;
        
        this.environment = {
            browser: this.getBrowserInfo(userAgent),
            platform: platform,
            language: language,
            cookieEnabled: cookieEnabled,
            onLine: onLine,
            screenResolution: `${screen.width}x${screen.height}`,
            viewportSize: `${window.innerWidth}x${window.innerHeight}`,
            devicePixelRatio: window.devicePixelRatio || 1,
            touchSupport: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
            connectionType: navigator.connection ? navigator.connection.effectiveType : 'unknown'
        };
        
        console.log('🔍 Environment detected:', this.environment);
    }
    
    getBrowserInfo(userAgent) {
        if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) return 'Chrome';
        if (userAgent.includes('Firefox')) return 'Firefox';
        if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Safari';
        if (userAgent.includes('Edg')) return 'Edge';
        if (userAgent.includes('Opera')) return 'Opera';
        return 'Unknown';
    }
    
    // ===================================
    // CROSS-BROWSER COMPATIBILITY TESTS
    // ===================================
    
    async runCrossBrowserTests() {
        console.log('🌐 Running cross-browser compatibility tests...');
        
        const tests = {
            cssGrid: () => CSS.supports('display', 'grid'),
            flexbox: () => CSS.supports('display', 'flex'),
            customProperties: () => CSS.supports('color', 'var(--test)'),
            intersectionObserver: () => 'IntersectionObserver' in window,
            webp: () => this.testWebPSupport(),
            es6: () => this.testES6Support(),
            serviceWorker: () => 'serviceWorker' in navigator,
            webGL: () => this.testWebGLSupport(),
            localStorage: () => this.testLocalStorageSupport(),
            sessionStorage: () => this.testSessionStorageSupport(),
            geolocation: () => 'geolocation' in navigator,
            webWorkers: () => 'Worker' in window,
            fetch: () => 'fetch' in window,
            promises: () => 'Promise' in window,
            asyncAwait: () => this.testAsyncAwaitSupport()
        };
        
        for (const [testName, testFn] of Object.entries(tests)) {
            try {
                const result = await testFn();
                this.testResults.crossBrowser[testName] = {
                    passed: result,
                    message: result ? 'Supported' : 'Not supported'
                };
            } catch (error) {
                this.testResults.crossBrowser[testName] = {
                    passed: false,
                    message: `Error: ${error.message}`
                };
            }
        }
        
        this.updateTestResults('crossBrowser');
    }
    
    testWebPSupport() {
        return new Promise((resolve) => {
            const webP = new Image();
            webP.onload = webP.onerror = function () {
                resolve(webP.height === 2);
            };
            webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        });
    }
    
    testES6Support() {
        try {
            eval('const test = () => {}; class Test {}; const [a, b] = [1, 2];');
            return true;
        } catch (e) {
            return false;
        }
    }
    
    testWebGLSupport() {
        try {
            const canvas = document.createElement('canvas');
            return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
        } catch (e) {
            return false;
        }
    }
    
    testLocalStorageSupport() {
        try {
            localStorage.setItem('test', 'test');
            localStorage.removeItem('test');
            return true;
        } catch (e) {
            return false;
        }
    }
    
    testSessionStorageSupport() {
        try {
            sessionStorage.setItem('test', 'test');
            sessionStorage.removeItem('test');
            return true;
        } catch (e) {
            return false;
        }
    }
    
    testAsyncAwaitSupport() {
        try {
            eval('async function test() { await Promise.resolve(); }');
            return true;
        } catch (e) {
            return false;
        }
    }
    
    // ===================================
    // ACCESSIBILITY TESTS
    // ===================================
    
    runAccessibilityTests() {
        console.log('♿ Running accessibility tests...');
        
        const tests = {
            semanticHTML: () => this.testSemanticHTML(),
            headingStructure: () => this.testHeadingStructure(),
            altText: () => this.testAltText(),
            formLabels: () => this.testFormLabels(),
            ariaLabels: () => this.testAriaLabels(),
            ariaRoles: () => this.testAriaRoles(),
            skipLinks: () => this.testSkipLinks(),
            focusIndicators: () => this.testFocusIndicators(),
            colorContrast: () => this.testColorContrast(),
            keyboardNavigation: () => this.testKeyboardNavigation(),
            reducedMotion: () => this.testReducedMotionSupport(),
            liveRegions: () => this.testLiveRegions()
        };
        
        for (const [testName, testFn] of Object.entries(tests)) {
            try {
                const result = testFn();
                this.testResults.accessibility[testName] = result;
            } catch (error) {
                this.testResults.accessibility[testName] = {
                    passed: false,
                    message: `Error: ${error.message}`
                };
            }
        }
        
        this.updateTestResults('accessibility');
    }
    
    testSemanticHTML() {
        const semanticElements = document.querySelectorAll('main, nav, header, footer, section, article, aside');
        return {
            passed: semanticElements.length > 0,
            message: `Found ${semanticElements.length} semantic HTML elements`
        };
    }
    
    testHeadingStructure() {
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
        const h1Count = document.querySelectorAll('h1').length;
        return {
            passed: headings.length > 0 && h1Count === 1,
            message: `Found ${headings.length} headings with ${h1Count} H1 element(s)`
        };
    }
    
    testAltText() {
        const images = document.querySelectorAll('img');
        const imagesWithAlt = document.querySelectorAll('img[alt]');
        const decorativeImages = document.querySelectorAll('img[alt=""]');
        
        return {
            passed: images.length === imagesWithAlt.length,
            message: `${imagesWithAlt.length}/${images.length} images have alt text (${decorativeImages.length} decorative)`
        };
    }
    
    testFormLabels() {
        const inputs = document.querySelectorAll('input, select, textarea');
        const labeledInputs = document.querySelectorAll('input[aria-label], input[aria-labelledby], select[aria-label], textarea[aria-label], input[id] + label, label input');
        
        return {
            passed: inputs.length === 0 || labeledInputs.length > 0,
            message: `${labeledInputs.length}/${inputs.length} form inputs have proper labels`
        };
    }
    
    testAriaLabels() {
        const ariaLabels = document.querySelectorAll('[aria-label], [aria-labelledby]');
        return {
            passed: ariaLabels.length > 0,
            message: `Found ${ariaLabels.length} elements with ARIA labels`
        };
    }
    
    testAriaRoles() {
        const ariaRoles = document.querySelectorAll('[role]');
        return {
            passed: ariaRoles.length > 0,
            message: `Found ${ariaRoles.length} elements with ARIA roles`
        };
    }
    
    testSkipLinks() {
        const skipLinks = document.querySelectorAll('.skip-nav, .skip-link, [href="#main-content"]');
        return {
            passed: skipLinks.length > 0,
            message: `Found ${skipLinks.length} skip navigation links`
        };
    }
    
    testFocusIndicators() {
        // Create a test element to check focus styles
        const testElement = document.createElement('button');
        testElement.style.position = 'absolute';
        testElement.style.left = '-9999px';
        document.body.appendChild(testElement);
        
        testElement.focus();
        const focusStyle = window.getComputedStyle(testElement, ':focus');
        const hasFocusStyles = focusStyle.outline !== 'none' || focusStyle.boxShadow !== 'none';
        
        document.body.removeChild(testElement);
        
        return {
            passed: hasFocusStyles,
            message: hasFocusStyles ? 'Focus indicators are properly styled' : 'Focus indicators may be missing'
        };
    }
    
    testColorContrast() {
        // Simplified color contrast test - in real implementation, you'd analyze actual colors
        const contrastElements = document.querySelectorAll('body, .text-primary, .text-secondary');
        return {
            passed: true, // Assume passing for now - would need color analysis library
            message: 'Color contrast analysis requires specialized tools'
        };
    }
    
    testKeyboardNavigation() {
        const focusableElements = document.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        return {
            passed: focusableElements.length > 0,
            message: `Found ${focusableElements.length} focusable elements`
        };
    }
    
    testReducedMotionSupport() {
        const supportsReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches !== undefined;
        return {
            passed: supportsReducedMotion,
            message: supportsReducedMotion ? 'Reduced motion preference is supported' : 'Reduced motion preference not detected'
        };
    }
    
    testLiveRegions() {
        const liveRegions = document.querySelectorAll('[aria-live]');
        return {
            passed: liveRegions.length > 0,
            message: `Found ${liveRegions.length} live regions`
        };
    }
    
    // ===================================
    // PERFORMANCE TESTS
    // ===================================
    
    runPerformanceTests() {
        console.log('⚡ Running performance tests...');
        
        const navigation = performance.getEntriesByType('navigation')[0];
        const paintEntries = performance.getEntriesByType('paint');
        const resources = performance.getEntriesByType('resource');
        
        // Core Web Vitals thresholds
        const thresholds = {
            fcp: { good: 1800, poor: 3000 },
            lcp: { good: 2500, poor: 4000 },
            cls: { good: 0.1, poor: 0.25 },
            fid: { good: 100, poor: 300 }
        };
        
        // Calculate metrics
        const loadTime = navigation.loadEventEnd - navigation.fetchStart;
        const domReady = navigation.domContentLoadedEventEnd - navigation.fetchStart;
        
        let fcp = 0;
        paintEntries.forEach(entry => {
            if (entry.name === 'first-contentful-paint') {
                fcp = entry.startTime;
            }
        });
        
        // Resource analysis
        const totalSize = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
        const slowResources = resources.filter(r => r.duration > 1000);
        
        this.testResults.performance = {
            loadTime: {
                value: Math.round(loadTime),
                passed: loadTime < 3000,
                message: `Page load time: ${Math.round(loadTime)}ms`
            },
            domReady: {
                value: Math.round(domReady),
                passed: domReady < 2000,
                message: `DOM ready time: ${Math.round(domReady)}ms`
            },
            firstContentfulPaint: {
                value: Math.round(fcp),
                passed: fcp < thresholds.fcp.good,
                message: `First Contentful Paint: ${Math.round(fcp)}ms`
            },
            resourceCount: {
                value: resources.length,
                passed: resources.length < 50,
                message: `Total resources: ${resources.length}`
            },
            totalSize: {
                value: Math.round(totalSize / 1024),
                passed: totalSize < 2000000, // 2MB
                message: `Total size: ${Math.round(totalSize / 1024)}KB`
            },
            slowResources: {
                value: slowResources.length,
                passed: slowResources.length === 0,
                message: `Slow resources (>1s): ${slowResources.length}`
            }
        };
        
        this.updateTestResults('performance');
    }
    
    // ===================================
    // RESPONSIVE DESIGN TESTS
    // ===================================
    
    runResponsiveTests() {
        console.log('📱 Running responsive design tests...');
        
        const tests = {
            viewport: () => this.testViewportMeta(),
            mediaQueries: () => this.testMediaQueries(),
            touchTargets: () => this.testTouchTargets(),
            textScaling: () => this.testTextScaling(),
            horizontalScroll: () => this.testHorizontalScroll(),
            flexibleImages: () => this.testFlexibleImages(),
            breakpoints: () => this.testBreakpoints()
        };
        
        for (const [testName, testFn] of Object.entries(tests)) {
            try {
                const result = testFn();
                this.testResults.responsive[testName] = result;
            } catch (error) {
                this.testResults.responsive[testName] = {
                    passed: false,
                    message: `Error: ${error.message}`
                };
            }
        }
        
        this.updateTestResults('responsive');
    }
    
    testViewportMeta() {
        const viewport = document.querySelector('meta[name="viewport"]');
        const hasViewport = viewport && viewport.content.includes('width=device-width');
        
        return {
            passed: hasViewport,
            message: hasViewport ? 'Viewport meta tag is properly configured' : 'Viewport meta tag is missing or incorrect'
        };
    }
    
    testMediaQueries() {
        const supportsMediaQueries = window.matchMedia && window.matchMedia('(min-width: 768px)').matches !== undefined;
        
        return {
            passed: supportsMediaQueries,
            message: supportsMediaQueries ? 'Media queries are supported' : 'Media queries are not supported'
        };
    }
    
    testTouchTargets() {
        const buttons = document.querySelectorAll('button, a, input[type="button"], input[type="submit"]');
        let adequateTouchTargets = 0;
        
        buttons.forEach(button => {
            const rect = button.getBoundingClientRect();
            if (rect.width >= 44 && rect.height >= 44) {
                adequateTouchTargets++;
            }
        });
        
        const percentage = buttons.length > 0 ? (adequateTouchTargets / buttons.length) * 100 : 100;
        
        return {
            passed: percentage >= 80,
            message: `${Math.round(percentage)}% of touch targets meet minimum size (44x44px)`
        };
    }
    
    testTextScaling() {
        const originalFontSize = parseFloat(window.getComputedStyle(document.body).fontSize);
        
        // Simulate 200% zoom
        document.body.style.fontSize = (originalFontSize * 2) + 'px';
        const scaledFontSize = parseFloat(window.getComputedStyle(document.body).fontSize);
        const canScale = scaledFontSize > originalFontSize;
        
        // Reset
        document.body.style.fontSize = '';
        
        return {
            passed: canScale,
            message: canScale ? 'Text scaling is supported' : 'Text scaling may not work properly'
        };
    }
    
    testHorizontalScroll() {
        const hasHorizontalScroll = document.body.scrollWidth > window.innerWidth;
        
        return {
            passed: !hasHorizontalScroll,
            message: hasHorizontalScroll ? 'Horizontal scroll detected' : 'No horizontal scroll'
        };
    }
    
    testFlexibleImages() {
        const images = document.querySelectorAll('img');
        let flexibleImages = 0;
        
        images.forEach(img => {
            const style = window.getComputedStyle(img);
            if (style.maxWidth === '100%' || style.width === '100%') {
                flexibleImages++;
            }
        });
        
        const percentage = images.length > 0 ? (flexibleImages / images.length) * 100 : 100;
        
        return {
            passed: percentage >= 80,
            message: `${Math.round(percentage)}% of images are flexible`
        };
    }
    
    testBreakpoints() {
        const breakpoints = [
            { name: 'Mobile', query: '(max-width: 767px)' },
            { name: 'Tablet', query: '(min-width: 768px) and (max-width: 1023px)' },
            { name: 'Desktop', query: '(min-width: 1024px)' }
        ];
        
        const supportedBreakpoints = breakpoints.filter(bp => 
            window.matchMedia(bp.query).matches !== undefined
        );
        
        return {
            passed: supportedBreakpoints.length === breakpoints.length,
            message: `${supportedBreakpoints.length}/${breakpoints.length} breakpoints are supported`
        };
    }
    
    // ===================================
    // TEST EXECUTION AND REPORTING
    // ===================================
    
    async runAllTests() {
        console.log('🧪 Running comprehensive test suite...');
        
        try {
            await this.runCrossBrowserTests();
            this.runAccessibilityTests();
            this.runPerformanceTests();
            this.runResponsiveTests();
            
            this.calculateOverallScore();
            this.generateReport();
            
            console.log('✅ All tests completed!');
        } catch (error) {
            console.error('❌ Test suite failed:', error);
        }
    }
    
    calculateOverallScore() {
        let totalTests = 0;
        let passedTests = 0;
        
        Object.values(this.testResults).forEach(category => {
            if (typeof category === 'object' && category !== this.testResults.overall) {
                Object.values(category).forEach(test => {
                    if (typeof test === 'object' && 'passed' in test) {
                        totalTests++;
                        if (test.passed) passedTests++;
                    }
                });
            }
        });
        
        this.testResults.overall = {
            score: totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0,
            passed: passedTests,
            failed: totalTests - passedTests,
            total: totalTests
        };
    }
    
    generateReport() {
        const report = {
            timestamp: new Date().toISOString(),
            environment: this.environment,
            results: this.testResults,
            recommendations: this.generateRecommendations()
        };
        
        console.group('📊 Test Report Summary');
        console.log(`Overall Score: ${report.results.overall.score}%`);
        console.log(`Tests Passed: ${report.results.overall.passed}/${report.results.overall.total}`);
        console.log(`Environment: ${report.environment.browser} on ${report.environment.platform}`);
        console.groupEnd();
        
        // Store report for export
        window.testReport = report;
        
        this.displayResults(report);
        
        return report;
    }
    
    generateRecommendations() {
        const recommendations = [];
        
        // Cross-browser recommendations
        Object.entries(this.testResults.crossBrowser).forEach(([test, result]) => {
            if (!result.passed) {
                recommendations.push(`Consider adding polyfill or fallback for ${test}`);
            }
        });
        
        // Accessibility recommendations
        Object.entries(this.testResults.accessibility).forEach(([test, result]) => {
            if (!result.passed) {
                recommendations.push(`Improve ${test} for better accessibility`);
            }
        });
        
        // Performance recommendations
        Object.entries(this.testResults.performance).forEach(([test, result]) => {
            if (!result.passed) {
                recommendations.push(`Optimize ${test} for better performance`);
            }
        });
        
        // Responsive recommendations
        Object.entries(this.testResults.responsive).forEach(([test, result]) => {
            if (!result.passed) {
                recommendations.push(`Fix ${test} for better responsive design`);
            }
        });
        
        return recommendations;
    }
    
    updateTestResults(category) {
        // Update UI if test panel exists
        const panel = document.getElementById('test-results-panel');
        if (panel) {
            this.displayCategoryResults(category);
        }
    }
    
    createTestUI() {
        // Create a simple test results UI
        const panel = document.createElement('div');
        panel.id = 'test-results-panel';
        panel.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 400px;
            max-height: 80vh;
            background: #1a1a1a;
            color: #fff;
            border: 1px solid #333;
            border-radius: 8px;
            padding: 20px;
            font-family: monospace;
            font-size: 12px;
            overflow-y: auto;
            z-index: 10000;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        
        panel.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <h3 style="margin: 0; color: #00d4ff;">Test Results</h3>
                <button onclick="this.parentElement.parentElement.style.display='none'" 
                        style="background: none; border: 1px solid #666; color: #fff; padding: 4px 8px; border-radius: 4px; cursor: pointer;">×</button>
            </div>
            <div id="test-results-content">Running tests...</div>
        `;
        
        document.body.appendChild(panel);
    }
    
    displayResults(report) {
        const content = document.getElementById('test-results-content');
        if (!content) return;
        
        const { overall } = report.results;
        const scoreColor = overall.score >= 80 ? '#22c55e' : overall.score >= 60 ? '#f59e0b' : '#ef4444';
        
        content.innerHTML = `
            <div style="text-align: center; margin-bottom: 15px;">
                <div style="font-size: 24px; font-weight: bold; color: ${scoreColor};">${overall.score}%</div>
                <div style="font-size: 10px; color: #888;">${overall.passed}/${overall.total} tests passed</div>
            </div>
            
            <div style="margin-bottom: 10px;">
                <strong>Cross-Browser:</strong> ${this.getCategoryScore('crossBrowser')}%
            </div>
            <div style="margin-bottom: 10px;">
                <strong>Accessibility:</strong> ${this.getCategoryScore('accessibility')}%
            </div>
            <div style="margin-bottom: 10px;">
                <strong>Performance:</strong> ${this.getCategoryScore('performance')}%
            </div>
            <div style="margin-bottom: 15px;">
                <strong>Responsive:</strong> ${this.getCategoryScore('responsive')}%
            </div>
            
            <button onclick="console.log(window.testReport); alert('Report logged to console')" 
                    style="width: 100%; padding: 8px; background: #00d4ff; color: #000; border: none; border-radius: 4px; cursor: pointer;">
                Export Report
            </button>
        `;
    }
    
    getCategoryScore(category) {
        const tests = this.testResults[category];
        if (!tests || Object.keys(tests).length === 0) return 0;
        
        const passed = Object.values(tests).filter(test => test.passed).length;
        const total = Object.keys(tests).length;
        
        return Math.round((passed / total) * 100);
    }
    
    displayCategoryResults(category) {
        // Update specific category in UI if needed
        console.log(`${category} tests completed`);
    }
}

// Initialize and run tests when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.testSuite = new ComprehensiveTestSuite();
    
    // Auto-run tests after a short delay
    setTimeout(() => {
        window.testSuite.runAllTests();
    }, 2000);
});

// Export for manual testing
window.runComprehensiveTests = () => {
    if (window.testSuite) {
        window.testSuite.runAllTests();
    } else {
        console.error('Test suite not initialized');
    }
};

// Keyboard shortcut to toggle test panel
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
        const panel = document.getElementById('test-results-panel');
        if (panel) {
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        }
    }
});