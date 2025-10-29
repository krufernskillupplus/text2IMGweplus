// This file tells WIX how to load our application.
// It creates a Custom Element that acts as a container.
// Inside this container, it places an iframe that points to our main index.html file.

class ImageGenerator extends HTMLElement {
  constructor() {
    super();
  }

  // This function is called when the element is added to the page.
  connectedCallback() {
    // Create an iframe element.
    const iframe = document.createElement('iframe');
    
    // Style the iframe to fill the entire container.
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    
    // Set the source of the iframe to our application's HTML file.
    // The path must be relative to the site's root directory.
    iframe.src = './public/index.html';
    
    // A title for accessibility.
    iframe.title = 'AI Image Generator';
    
    // Allow clipboard permissions if needed within the app.
    iframe.allow = "clipboard-write";

    // Attach the fully configured iframe to our custom element.
    this.appendChild(iframe);
  }
}

// Register the custom element with the browser, giving it a unique tag name.
// This tag name must match the one set in the WIX Editor.
customElements.define('image-generator-app', ImageGenerator);
