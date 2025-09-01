const fs = require('fs');
const path = require('path');

function injectConsoleCapture() {
  const buildDir = path.join(process.cwd(), '.next');
  
  if (!fs.existsSync(buildDir)) {
    console.log('Build directory not found. Skipping console capture injection.');
    return;
  }

  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
  
  function processHtmlFiles(dir) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    
    files.forEach(file => {
      const filePath = path.join(dir, file.name);
      
      if (file.isDirectory()) {
        processHtmlFiles(filePath);
      } else if (file.name.endsWith('.html')) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Only inject if not already present
        if (!content.includes('dashboard-console-capture.js')) {
          // Try to inject in head first, fallback to before </body>
          if (content.includes('</head>')) {
            content = content.replace('</head>', `  ${scriptTag}\n</head>`);
          } else if (content.includes('</body>')) {
            content = content.replace('</body>', `  ${scriptTag}\n</body>`);
          }
          
          fs.writeFileSync(filePath, content, 'utf8');
          console.log(`Injected console capture script into ${filePath}`);
        }
      }
    });
  }
  
  try {
    processHtmlFiles(buildDir);
    console.log('Console capture script injection completed.');
  } catch (error) {
    console.error('Error injecting console capture script:', error);
  }
}

injectConsoleCapture();