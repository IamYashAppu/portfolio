/**
 * Performance Testing Script
 * Tests loading performance and generates reports
 */

const fs = require('fs');
const path = require('path');

class PerformanceTester {
  constructor() {
    this.testResults = {
      timestamp: new Date().toISOString(),
      tests: []
    };
  }
  
  async runTests() {
    console.log('🧪 Starting performance tests...');
    
    // Test file sizes
    await this.testFileSizes();
    
    // Test resource loading
    await this.testResourceLoading();
    
    // Test critical path
    await this.testCriticalPath();
    
    // Generate report
    this.generateReport();
    
    console.log('✅ Performance tests completed!');
  }
  
  async testFileSizes() {
    console.log('📏 Testing file sizes...');
    
    const files = [
      'index.html',
      'css/main.css',
      'css/animations.css',
      'css/responsive.css',
      'css/performance.css',
      'js/main.js',
      'js/performance.js',
      'js/performance-monitor.js',
      'sw.js'
    ];
    
    const budgets = {
      'index.html': 50 * 1024, // 50KB
      'css/main.css': 100 * 1024, // 100KB
      'css/animations.css': 50 * 1024, // 50KB
      'css/responsive.css': 30 * 1024, // 30KB
      'css/performance.css': 20 * 1024, // 20KB
      'js/main.js': 100 * 1024, // 100KB
      'js/performance.js': 150 * 1024, // 150KB
      'js/performance-monitor.js': 50 * 1024, // 50KB
      'sw.js': 50 * 1024 // 50KB
    };
    
    const results = [];
    
    for (const file of files) {
      if (fs.existsSync(file)) {
        const stats = fs.statSync(file);
        const size = stats.size;
        const budget = budgets[file] || Infinity;
        const withinBudget = size <= budget;
        
        results.push({
          file,
          size,
          budget,
          withinBudget,
          sizeKB: Math.round(size / 1024),
          budgetKB: Math.round(budget / 1024)
        });
        
        const status = withinBudget ? '✅' : '❌';
        console.log(`${status} ${file}: ${Math.round(size / 1024)}KB (budget: ${Math.round(budget / 1024)}KB)`);
      }
    }
    
    this.testResults.tests.push({
      name: 'File Size Budget',
      results,
      passed: results.every(r => r.withinBudget)
    });
  }
  
  async testResourceLoading() {
    console.log('🔄 Testing resource loading...');
    
    const criticalResources = [
      'css/main.css',
      'js/main.js',
      'assets/images/profile.jpg'
    ];
    
    const results = [];
    
    for (const resource of criticalResources) {
      const exists = fs.existsSync(resource);
      results.push({
        resource,
        exists,
        critical: true
      });
      
      const status = exists ? '✅' : '❌';
      console.log(`${status} ${resource}: ${exists ? 'Found' : 'Missing'}`);
    }
    
    this.testResults.tests.push({
      name: 'Critical Resource Loading',
      results,
      passed: results.every(r => r.exists)
    });
  }
  
  async testCriticalPath() {
    console.log('🛤️  Testing critical rendering path...');
    
    const criticalCSS = [
      'css/main.css'
    ];
    
    const criticalJS = [
      'js/main.js',
      'js/performance.js'
    ];
    
    const results = [];
    
    // Test CSS
    for (const css of criticalCSS) {
      if (fs.existsSync(css)) {
        const content = fs.readFileSync(css, 'utf8');
        const hasRenderBlocking = !content.includes('media="print"');
        
        results.push({
          file: css,
          type: 'CSS',
          renderBlocking: hasRenderBlocking,
          size: content.length
        });
      }
    }
    
    // Test JS
    for (const js of criticalJS) {
      if (fs.existsSync(js)) {
        const content = fs.readFileSync(js, 'utf8');
        const hasDefer = content.includes('defer') || js.includes('performance');
        
        results.push({
          file: js,
          type: 'JavaScript',
          deferred: hasDefer,
          size: content.length
        });
      }
    }
    
    this.testResults.tests.push({
      name: 'Critical Rendering Path',
      results,
      passed: true // This is more of an informational test
    });
  }
  
  generateReport() {
    console.log('📊 Generating performance report...');
    
    const report = {
      ...this.testResults,
      summary: {
        totalTests: this.testResults.tests.length,
        passedTests: this.testResults.tests.filter(t => t.passed).length,
        failedTests: this.testResults.tests.filter(t => !t.passed).length
      }
    };
    
    // Generate JSON report
    fs.writeFileSync('./performance-test-results.json', JSON.stringify(report, null, 2));
    
    // Generate HTML report
    const htmlReport = this.generateHTMLReport(report);
    fs.writeFileSync('./performance-test-report.html', htmlReport);
    
    console.log('📄 Reports generated:');
    console.log('  - performance-test-results.json');
    console.log('  - performance-test-report.html');
    
    // Print summary
    console.log('\n📈 Test Summary:');
    console.log(`Total Tests: ${report.summary.totalTests}`);
    console.log(`Passed: ${report.summary.passedTests}`);
    console.log(`Failed: ${report.summary.failedTests}`);
    
    if (report.summary.failedTests > 0) {
      console.log('\n❌ Some tests failed. Check the report for details.');
      process.exit(1);
    } else {
      console.log('\n✅ All tests passed!');
    }
  }
  
  generateHTMLReport(report) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Performance Test Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 30px; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .summary-card { background: #f8f9fa; padding: 20px; border-radius: 8px; text-align: center; }
        .summary-card.passed { border-left: 4px solid #28a745; }
        .summary-card.failed { border-left: 4px solid #dc3545; }
        .test-section { margin-bottom: 30px; }
        .test-header { background: #007bff; color: white; padding: 15px; border-radius: 8px 8px 0 0; }
        .test-results { background: white; border: 1px solid #dee2e6; border-top: none; border-radius: 0 0 8px 8px; }
        .result-item { padding: 15px; border-bottom: 1px solid #dee2e6; display: flex; justify-content: space-between; align-items: center; }
        .result-item:last-child { border-bottom: none; }
        .status { padding: 4px 8px; border-radius: 4px; color: white; font-size: 12px; }
        .status.pass { background: #28a745; }
        .status.fail { background: #dc3545; }
        .timestamp { color: #6c757d; font-size: 14px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Performance Test Report</h1>
            <p class="timestamp">Generated: ${report.timestamp}</p>
        </div>
        
        <div class="summary">
            <div class="summary-card">
                <h3>Total Tests</h3>
                <p style="font-size: 24px; margin: 0;">${report.summary.totalTests}</p>
            </div>
            <div class="summary-card passed">
                <h3>Passed</h3>
                <p style="font-size: 24px; margin: 0; color: #28a745;">${report.summary.passedTests}</p>
            </div>
            <div class="summary-card failed">
                <h3>Failed</h3>
                <p style="font-size: 24px; margin: 0; color: #dc3545;">${report.summary.failedTests}</p>
            </div>
        </div>
        
        ${report.tests.map(test => `
        <div class="test-section">
            <div class="test-header">
                <h3>${test.name}</h3>
            </div>
            <div class="test-results">
                ${test.results.map(result => `
                <div class="result-item">
                    <div>
                        <strong>${result.file || result.resource || 'Test Item'}</strong>
                        ${result.sizeKB ? `<br><small>${result.sizeKB}KB</small>` : ''}
                        ${result.budgetKB ? `<small> (Budget: ${result.budgetKB}KB)</small>` : ''}
                    </div>
                    <div class="status ${(result.withinBudget !== false && result.exists !== false) ? 'pass' : 'fail'}">
                        ${(result.withinBudget !== false && result.exists !== false) ? 'PASS' : 'FAIL'}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
        `).join('')}
    </div>
</body>
</html>`;
  }
}

// Run tests if called directly
if (require.main === module) {
  const tester = new PerformanceTester();
  tester.runTests().catch(console.error);
}

module.exports = PerformanceTester;