/**
 * Performance Monitoring and Analytics
 * Tracks Core Web Vitals and performance metrics
 */

class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.observers = [];
    this.isDebugMode = localStorage.getItem('performance-debug') === 'true';
    
    this.init();
  }
  
  init() {
    this.setupCoreWebVitals();
    this.setupResourceTiming();
    this.setupUserTiming();
    this.setupNetworkInformation();
    
    if (this.isDebugMode) {
      this.setupDebugPanel();
    }
    
    // Report metrics when page is about to unload
    window.addEventListener('beforeunload', () => {
      this.reportMetrics();
    });
  }
  
  // ===================================
  // CORE WEB VITALS MONITORING
  // ===================================
  
  setupCoreWebVitals() {
    // Largest Contentful Paint (LCP)
    this.observeLCP();
    
    // First Input Delay (FID)
    this.observeFID();
    
    // Cumulative Layout Shift (CLS)
    this.observeCLS();
    
    // First Contentful Paint (FCP)
    this.observeFCP();
    
    // Time to Interactive (TTI)
    this.observeTTI();
  }
  
  observeLCP() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        this.metrics.lcp = {
          value: lastEntry.startTime,
          rating: this.getRating(lastEntry.startTime, [2500, 4000]),
          element: lastEntry.element?.tagName || 'unknown'
        };
        
        this.updateDebugPanel();
      });
      
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(observer);
    }
  }
  
  observeFID() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          this.metrics.fid = {
            value: entry.processingStart - entry.startTime,
            rating: this.getRating(entry.processingStart - entry.startTime, [100, 300])
          };
          
          this.updateDebugPanel();
        });
      });
      
      observer.observe({ entryTypes: ['first-input'] });
      this.observers.push(observer);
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
        
        this.metrics.cls = {
          value: clsValue,
          rating: this.getRating(clsValue, [0.1, 0.25])
        };
        
        this.updateDebugPanel();
      });
      
      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(observer);
    }
  }
  
  observeFCP() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          if (entry.name === 'first-contentful-paint') {
            this.metrics.fcp = {
              value: entry.startTime,
              rating: this.getRating(entry.startTime, [1800, 3000])
            };
            
            this.updateDebugPanel();
          }
        });
      });
      
      observer.observe({ entryTypes: ['paint'] });
      this.observers.push(observer);
    }
  }
  
  observeTTI() {
    // Simplified TTI calculation
    window.addEventListener('load', () => {
      setTimeout(() => {
        const navigation = performance.getEntriesByType('navigation')[0];
        const tti = navigation.domContentLoadedEventEnd;
        
        this.metrics.tti = {
          value: tti,
          rating: this.getRating(tti, [3800, 7300])
        };
        
        this.updateDebugPanel();
      }, 0);
    });
  }
  
  // ===================================
  // RESOURCE TIMING MONITORING
  // ===================================
  
  setupResourceTiming() {
    window.addEventListener('load', () => {
      const resources = performance.getEntriesByType('resource');
      
      const resourceMetrics = {
        totalResources: resources.length,
        totalSize: resources.reduce((sum, r) => sum + (r.transferSize || 0), 0),
        slowResources: resources.filter(r => r.duration > 1000),
        imageResources: resources.filter(r => r.initiatorType === 'img'),
        scriptResources: resources.filter(r => r.initiatorType === 'script'),
        styleResources: resources.filter(r => r.initiatorType === 'link')
      };
      
      this.metrics.resources = resourceMetrics;
      this.updateDebugPanel();
    });
  }
  
  // ===================================
  // USER TIMING MONITORING
  // ===================================
  
  setupUserTiming() {
    // Mark critical points
    this.mark('app-start');
    
    document.addEventListener('DOMContentLoaded', () => {
      this.mark('dom-ready');
      this.measure('dom-load-time', 'app-start', 'dom-ready');
    });
    
    window.addEventListener('load', () => {
      this.mark('app-loaded');
      this.measure('total-load-time', 'app-start', 'app-loaded');
    });
  }
  
  mark(name) {
    if ('performance' in window && performance.mark) {
      performance.mark(name);
    }
  }
  
  measure(name, startMark, endMark) {
    if ('performance' in window && performance.measure) {
      try {
        performance.measure(name, startMark, endMark);
        
        const measure = performance.getEntriesByName(name)[0];
        if (measure) {
          this.metrics.userTiming = this.metrics.userTiming || {};
          this.metrics.userTiming[name] = measure.duration;
          this.updateDebugPanel();
        }
      } catch (error) {
        console.warn('Performance measure failed:', error);
      }
    }
  }
  
  // ===================================
  // NETWORK INFORMATION
  // ===================================
  
  setupNetworkInformation() {
    if ('connection' in navigator) {
      const connection = navigator.connection;
      
      this.metrics.network = {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt,
        saveData: connection.saveData
      };
      
      // Monitor connection changes
      connection.addEventListener('change', () => {
        this.metrics.network = {
          effectiveType: connection.effectiveType,
          downlink: connection.downlink,
          rtt: connection.rtt,
          saveData: connection.saveData
        };
        this.updateDebugPanel();
      });
    }
  }
  
  // ===================================
  // PERFORMANCE RATING
  // ===================================
  
  getRating(value, thresholds) {
    if (value <= thresholds[0]) return 'good';
    if (value <= thresholds[1]) return 'needs-improvement';
    return 'poor';
  }
  
  // ===================================
  // DEBUG PANEL
  // ===================================
  
  setupDebugPanel() {
    const panel = document.createElement('div');
    panel.id = 'performance-debug-panel';
    panel.className = 'performance-debug';
    panel.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <strong>Performance Metrics</strong>
        <button onclick="this.parentElement.parentElement.classList.toggle('hidden')" style="background: none; border: 1px solid #666; color: #fff; padding: 2px 6px; border-radius: 2px; cursor: pointer;">×</button>
      </div>
      <div id="performance-metrics-content"></div>
    `;
    
    document.body.appendChild(panel);
    
    // Add toggle shortcut
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        panel.classList.toggle('hidden');
      }
    });
  }
  
  updateDebugPanel() {
    if (!this.isDebugMode) return;
    
    const content = document.getElementById('performance-metrics-content');
    if (!content) return;
    
    const metricsHTML = Object.entries(this.metrics).map(([key, value]) => {
      if (typeof value === 'object' && value.value !== undefined) {
        return `<div class="performance-metric ${value.rating}">${key.toUpperCase()}: ${Math.round(value.value)}ms (${value.rating})</div>`;
      } else if (key === 'resources') {
        return `<div class="performance-metric">Resources: ${value.totalResources} (${(value.totalSize / 1024).toFixed(1)}KB)</div>`;
      } else if (key === 'network') {
        return `<div class="performance-metric">Network: ${value.effectiveType} (${value.downlink}Mbps)</div>`;
      } else if (key === 'userTiming') {
        return Object.entries(value).map(([name, duration]) => 
          `<div class="performance-metric">${name}: ${Math.round(duration)}ms</div>`
        ).join('');
      }
      return '';
    }).join('');
    
    content.innerHTML = metricsHTML;
  }
  
  // ===================================
  // PERFORMANCE REPORTING
  // ===================================
  
  reportMetrics() {
    // In a real application, you would send these metrics to your analytics service
    console.log('Performance Metrics Report:', this.metrics);
    
    // Example: Send to analytics
    // this.sendToAnalytics(this.metrics);
  }
  
  sendToAnalytics(metrics) {
    // Example implementation for sending metrics to analytics service
    if ('sendBeacon' in navigator) {
      const data = JSON.stringify({
        url: window.location.href,
        timestamp: Date.now(),
        userAgent: navigator.userAgent,
        metrics: metrics
      });
      
      navigator.sendBeacon('/analytics/performance', data);
    }
  }
  
  // ===================================
  // PUBLIC API
  // ===================================
  
  // Enable/disable debug mode
  toggleDebug() {
    this.isDebugMode = !this.isDebugMode;
    localStorage.setItem('performance-debug', this.isDebugMode.toString());
    
    if (this.isDebugMode) {
      this.setupDebugPanel();
    } else {
      const panel = document.getElementById('performance-debug-panel');
      if (panel) {
        panel.remove();
      }
    }
  }
  
  // Get current metrics
  getMetrics() {
    return { ...this.metrics };
  }
  
  // Clean up observers
  destroy() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
    
    const panel = document.getElementById('performance-debug-panel');
    if (panel) {
      panel.remove();
    }
  }
}

// Initialize performance monitor
document.addEventListener('DOMContentLoaded', () => {
  window.performanceMonitor = new PerformanceMonitor();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PerformanceMonitor;
}