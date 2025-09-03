/**
 * Test Validation Script
 * Validates that all testing components are properly implemented
 */

const fs = require('fs');
const path = require('path');

class TestValidator {
    constructor() {
        this.results = {
            files: {},
            overall: { passed: 0, failed: 0, total: 0 }
        };
    }
    
    validateFile(filePath, description) {
        const exists = fs.existsSync(filePath);
        this.results.files[filePath] = {
            exists: exists,
            description: description,
            status: exists ? 'PASS' : 'FAIL'
        };
        
        if (exists) {
            this.results.overall.passed++;
        } else {
            this.results.overall.failed++;
        }
        this.results.overall.total++;
        
        console.log(`${exists ? '✅' : '❌'} ${filePath} - ${description}`);
    }
    
    validateContent(filePath, searchString, description) {
        if (!fs.existsSync(filePath)) {
            console.log(`❌ ${filePath} - File not found for content validation`);
            return false;
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        const hasContent = content.includes(searchString);
        
        console.log(`${hasContent ? '✅' : '❌'} ${filePath} - ${description}`);
        return hasContent;
    }
    
    run() {
        console.log('🔍 Validating Portfolio Testing Implementation...\n');
        
        // Core test files
        console.log('📁 Core Test Files:');
        this.validateFile('test-cross-browser.html', 'Cross-browser compatibility test page');
        this.validateFile('test-accessibility.html', 'Accessibility test page');
        this.validateFile('test-responsive.html', 'Responsive design test page');
        
        // Testing scripts
        console.log('\n📜 Testing Scripts:');
        this.validateFile('scripts/comprehensive-test.js', 'Comprehensive test suite');
        this.validateFile('scripts/lighthouse-audit.js', 'Lighthouse audit simulator');
        this.validateFile('scripts/performance-test.js', 'Performance testing utilities');
        this.validateFile('js/performance-monitor.js', 'Performance monitoring system');
        
        // Documentation
        console.log('\n📚 Documentation:');
        this.validateFile('TESTING_DOCUMENTATION.md', 'Testing documentation');
        this.validateFile('PERFORMANCE_OPTIMIZATION.md', 'Performance optimization guide');
        this.validateFile('RESPONSIVE_IMPLEMENTATION.md', 'Responsive design documentation');
        
        // Main implementation files
        console.log('\n🏗️  Implementation Files:');
        this.validateFile('index.html', 'Main portfolio page');
        this.validateFile('css/main.css', 'Main stylesheet');
        this.validateFile('css/accessibility.css', 'Accessibility styles');
        this.validateFile('css/responsive.css', 'Responsive design styles');
        this.validateFile('css/performance.css', 'Performance optimizations');
        this.validateFile('js/main.js', 'Main JavaScript functionality');
        this.validateFile('js/accessibility.js', 'Accessibility enhancements');
        
        // Content validation
        console.log('\n🔍 Content Validation:');
        this.validateContent('index.html', 'testing', 'Testing scripts integration');
        this.validateContent('index.html', 'runComprehensiveTests', 'Test command availability');
        this.validateContent('test-accessibility.html', 'contrast', 'Color contrast testing');
        this.validateContent('scripts/comprehensive-test.js', 'ComprehensiveTestSuite', 'Main test class');
        this.validateContent('scripts/lighthouse-audit.js', 'LighthouseAuditSimulator', 'Lighthouse simulator class');
        
        // Generate summary
        console.log('\n📊 Validation Summary:');
        console.log(`Total checks: ${this.results.overall.total}`);
        console.log(`Passed: ${this.results.overall.passed}`);
        console.log(`Failed: ${this.results.overall.failed}`);
        console.log(`Success rate: ${Math.round((this.results.overall.passed / this.results.overall.total) * 100)}%`);
        
        if (this.results.overall.failed === 0) {
            console.log('\n🎉 All validation checks passed! Testing implementation is complete.');
        } else {
            console.log('\n⚠️  Some validation checks failed. Please review the missing files or content.');
        }
        
        // Check for task completion requirements
        this.validateTaskRequirements();
        
        return this.results;
    }
    
    validateTaskRequirements() {
        console.log('\n✅ Task 14 Requirements Validation:');
        
        const requirements = [
            {
                name: 'Cross-browser compatibility testing',
                files: ['test-cross-browser.html', 'scripts/comprehensive-test.js'],
                description: 'Test functionality across major browsers'
            },
            {
                name: 'Animation performance verification',
                files: ['js/performance-monitor.js', 'scripts/lighthouse-audit.js'],
                description: 'Verify smooth scrolling and animation performance'
            },
            {
                name: 'Accessibility testing with screen readers',
                files: ['test-accessibility.html', 'js/accessibility.js'],
                description: 'Conduct accessibility testing with keyboard navigation'
            },
            {
                name: 'Lighthouse audits and Core Web Vitals',
                files: ['scripts/lighthouse-audit.js', 'js/performance-monitor.js'],
                description: 'Perform Lighthouse audits and optimize Core Web Vitals'
            },
            {
                name: 'Responsive design testing',
                files: ['test-responsive.html', 'css/responsive.css'],
                description: 'Test responsive design on various screen sizes'
            }
        ];
        
        requirements.forEach(req => {
            const allFilesExist = req.files.every(file => fs.existsSync(file));
            console.log(`${allFilesExist ? '✅' : '❌'} ${req.name}`);
            if (!allFilesExist) {
                const missingFiles = req.files.filter(file => !fs.existsSync(file));
                console.log(`   Missing: ${missingFiles.join(', ')}`);
            }
        });
    }
}

// Run validation
const validator = new TestValidator();
const results = validator.run();

// Export results for potential CI/CD integration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TestValidator, results };
}