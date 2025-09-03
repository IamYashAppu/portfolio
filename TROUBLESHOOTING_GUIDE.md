# Portfolio Website Troubleshooting Guide

## 🚨 Display Issues - Quick Fixes

If you're experiencing issues where sections are not visible, blank spaces appear, or navigation isn't working, follow these steps:

### Immediate Solutions

#### 1. **Clear Browser Cache**
```
- Press Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac) to hard refresh
- Or go to Developer Tools (F12) → Application → Storage → Clear Storage
```

#### 2. **Check Console for Errors**
```
- Press F12 to open Developer Tools
- Go to Console tab
- Look for any red error messages
- Take a screenshot if you see errors
```

#### 3. **Manual Fix Command**
```javascript
// Open browser console (F12) and run:
fixDisplayIssues();
```

#### 4. **Test with Minimal Version**
```
- Open test-minimal.html in your browser
- If this works but main site doesn't, it's a CSS/JS loading issue
```

### Files Added to Fix Issues

I've added several fix files to resolve the display problems:

1. **`css/fix-display.css`** - Emergency CSS fixes
2. **`js/fix-display.js`** - JavaScript visibility fixes  
3. **`debug-display.html`** - Diagnostic tool
4. **`test-minimal.html`** - Minimal working version

### Common Issues and Solutions

#### Issue 1: Sections Not Visible
**Symptoms:** Hero section, skills, or other sections appear blank

**Causes:**
- CSS animations starting with `opacity: 0`
- JavaScript errors preventing animation completion
- AOS (Animate On Scroll) library not loading

**Solutions:**
1. The fix CSS file forces all sections to be visible
2. The fix JavaScript ensures animations complete properly
3. Manual command: `fixDisplayIssues()` in console

#### Issue 2: Navigation Not Working
**Symptoms:** Menu items don't respond to clicks

**Causes:**
- JavaScript errors in main.js
- Event listeners not binding properly
- CSS hiding navigation elements

**Solutions:**
1. Check browser console for JavaScript errors
2. Refresh page with Ctrl+Shift+R
3. Use minimal test version to verify basic functionality

#### Issue 3: Blank Spaces Between Sections
**Symptoms:** Large empty areas between content sections

**Causes:**
- CSS transforms moving content off-screen
- Animation delays causing temporary invisibility
- Responsive CSS hiding content inappropriately

**Solutions:**
1. Fix CSS removes problematic transforms
2. JavaScript fix ensures proper element positioning
3. Check responsive breakpoints in DevTools

### Diagnostic Steps

#### Step 1: Run Diagnostic Tool
```
1. Open debug-display.html in your browser
2. Click "Run Full Diagnostic"
3. Review the results for specific issues
4. Follow recommended fixes
```

#### Step 2: Check File Loading
```javascript
// In browser console, check if files loaded:
console.log('CSS loaded:', !!document.querySelector('link[href*="main.css"]'));
console.log('JS loaded:', typeof Navigation !== 'undefined');
```

#### Step 3: Test Individual Components
```javascript
// Test navigation
document.querySelector('.nav-link').click();

// Test animations
document.querySelector('.hero-section').style.opacity = '1';

// Test responsive design
window.dispatchEvent(new Event('resize'));
```

### Browser-Specific Issues

#### Chrome/Edge
- Usually works best
- Check for extension conflicts
- Disable ad blockers temporarily

#### Firefox
- May have CSS Grid issues on older versions
- Check for strict privacy settings blocking resources

#### Safari
- WebKit-specific CSS issues possible
- Check for WebP image support
- Verify CSS custom properties work

#### Mobile Browsers
- Touch events may not register
- Viewport issues on iOS
- Performance mode may hide animations

### Performance-Related Fixes

#### If Site Loads Slowly
```javascript
// Enable performance mode
document.body.classList.add('performance-mode');

// Disable heavy animations
document.body.classList.add('reduce-motion');
```

#### If Animations Are Choppy
```javascript
// Force GPU acceleration
document.body.classList.add('gpu-accelerated');

// Reduce animation complexity
document.body.classList.add('simple-animations');
```

### Testing Commands

Run these in the browser console to test functionality:

```javascript
// Test all sections are visible
document.querySelectorAll('section').forEach((section, i) => {
    console.log(`Section ${i}:`, section.id, window.getComputedStyle(section).opacity);
});

// Test navigation
document.querySelectorAll('.nav-link').forEach(link => {
    console.log('Nav link:', link.textContent, link.href);
});

// Test animations
console.log('AOS loaded:', typeof AOS !== 'undefined');
console.log('GSAP loaded:', typeof gsap !== 'undefined');

// Force show all content
document.querySelectorAll('*').forEach(el => {
    if (window.getComputedStyle(el).opacity === '0') {
        el.style.opacity = '1';
    }
});
```

### File Structure Check

Ensure these files exist and are accessible:

#### CSS Files
- ✅ `css/main.css`
- ✅ `css/animations.css`
- ✅ `css/responsive.css`
- ✅ `css/accessibility.css`
- ✅ `css/performance.css`
- ✅ `css/fix-display.css` (new)

#### JavaScript Files
- ✅ `js/main.js`
- ✅ `js/animations.js`
- ✅ `js/projects.js`
- ✅ `js/accessibility.js`
- ✅ `js/performance.js`
- ✅ `js/fix-display.js` (new)

#### Test Files
- ✅ `test-minimal.html` (new)
- ✅ `debug-display.html` (new)
- ✅ `test-accessibility.html`
- ✅ `test-cross-browser.html`

### Advanced Debugging

#### Network Issues
```javascript
// Check if all resources loaded
performance.getEntriesByType('resource').forEach(resource => {
    if (resource.name.includes('.css') || resource.name.includes('.js')) {
        console.log(resource.name, resource.responseEnd > 0 ? 'loaded' : 'failed');
    }
});
```

#### CSS Issues
```javascript
// Check computed styles
const hero = document.querySelector('.hero-section');
if (hero) {
    const styles = window.getComputedStyle(hero);
    console.log('Hero display:', styles.display);
    console.log('Hero opacity:', styles.opacity);
    console.log('Hero visibility:', styles.visibility);
}
```

#### Animation Issues
```javascript
// Check animation states
document.querySelectorAll('[data-aos]').forEach(el => {
    console.log('AOS element:', el.dataset.aos, el.classList.contains('aos-animate'));
});
```

### Contact Support

If issues persist after trying these fixes:

1. **Take Screenshots** of the problem
2. **Copy Console Errors** (F12 → Console tab)
3. **Note Browser Version** and operating system
4. **Test in Different Browser** to isolate the issue
5. **Try Incognito/Private Mode** to rule out extensions

### Temporary Workarounds

While investigating issues, you can:

1. **Use the minimal version** (`test-minimal.html`) as a backup
2. **Disable animations** by adding `?no-animations` to the URL
3. **Enable performance mode** by adding `?performance` to the URL
4. **Force visibility** by running `fixDisplayIssues()` in console

### Prevention

To avoid future issues:

1. **Always test in multiple browsers**
2. **Check console for errors regularly**
3. **Use the diagnostic tools before making changes**
4. **Keep backup versions of working files**
5. **Test on different devices and screen sizes**

---

## 🔧 Quick Reference Commands

```javascript
// Emergency fixes
fixDisplayIssues();                    // Fix all display issues
document.body.classList.add('performance-mode');  // Performance mode
document.body.classList.add('reduce-motion');     // Disable animations

// Diagnostic commands
runComprehensiveTests();               // Run all tests
runLighthouseAudit();                 // Performance audit
checkVisibility();                    // Check section visibility

// Manual overrides
document.querySelectorAll('section').forEach(s => s.style.opacity = '1');  // Show all sections
document.querySelectorAll('[data-aos]').forEach(el => el.classList.add('aos-animate'));  // Fix AOS
```

This troubleshooting guide should help resolve the display issues you're experiencing. The fix files I've added will automatically resolve most common problems.