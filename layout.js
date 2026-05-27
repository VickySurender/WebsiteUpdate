(function () {
  const page = document.body.dataset.page || "home";
  const navActive = (name) => (page === name ? ' class="active" aria-current="page"' : "");

  const headerHtml = `
  <aside class="theme-panel" id="themePanel" aria-label="Website color settings">
    <button class="theme-toggle" id="themeToggle" type="button" aria-label="Open color settings" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="12" cy="17" r="3"/></svg>
    </button>
    <div class="theme-card">
      <h2>Color Settings</h2>
      <p>Pick a round theme</p>
      <div class="theme-swatches" role="group" aria-label="Choose color theme">
        <button class="swatch active" type="button" data-theme="fresh" aria-label="Fresh green theme"><span class="dot" style="background:#0f9f6e"></span><span class="dot" style="background:#ffd84d"></span><span class="dot" style="background:#ffffff"></span></button>
        <button class="swatch" type="button" data-theme="deep" aria-label="Deep forest theme"><span class="dot" style="background:#064e3b"></span><span class="dot" style="background:#facc15"></span><span class="dot" style="background:#f8fff4"></span></button>
        <button class="swatch" type="button" data-theme="lime" aria-label="Lime theme"><span class="dot" style="background:#65a30d"></span><span class="dot" style="background:#fde047"></span><span class="dot" style="background:#ffffff"></span></button>
        <button class="swatch" type="button" data-theme="ocean" aria-label="Ocean blue theme"><span class="dot" style="background:#0284c7"></span><span class="dot" style="background:#38bdf8"></span><span class="dot" style="background:#f0f9ff"></span></button>
        <button class="swatch" type="button" data-theme="sunset" aria-label="Sunset orange theme"><span class="dot" style="background:#ea580c"></span><span class="dot" style="background:#fb923c"></span><span class="dot" style="background:#fff7ed"></span></button>
        <button class="swatch" type="button" data-theme="royal" aria-label="Royal purple theme"><span class="dot" style="background:#6d28d9"></span><span class="dot" style="background:#a78bfa"></span><span class="dot" style="background:#faf5ff"></span></button>
        <button class="swatch" type="button" data-theme="slate" aria-label="Slate gray theme"><span class="dot" style="background:#334155"></span><span class="dot" style="background:#94a3b8"></span><span class="dot" style="background:#f8fafc"></span></button>
        <button class="swatch" type="button" data-theme="coral" aria-label="Coral pink theme"><span class="dot" style="background:#e11d48"></span><span class="dot" style="background:#fb7185"></span><span class="dot" style="background:#fff1f2"></span></button>
      </div>
    </div>
  </aside>
  <button class="scroll-jump scroll-up" id="scrollTop" type="button" aria-label="Scroll to top" hidden>↑</button>
  <button class="scroll-jump scroll-down" id="scrollDown" type="button" aria-label="Scroll to bottom" hidden>↓</button>
  <div class="contact-actions" aria-label="Quick contact buttons">
    <a class="whatsapp-button" href="https://wa.me/919015177475" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg class="icon-wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      <span class="wa-label">WhatsApp</span>
    </a>
    <a class="call-button" href="tel:+919015177475" aria-label="Call +91 90151 77475"><span>☎</span> Call</a>
  </div>
  <div class="top-contact-bar">
    <div class="top-contact-left">
      <a href="tel:+919015177475"><span aria-hidden="true">☎</span> +91 90151 77475</a>
      <a href="mailto:contact@mayratransport.in"><span aria-hidden="true">✉</span> contact@mayratransport.in</a>
    </div>
    <div class="top-socials" aria-label="Social links">
      <a href="#" aria-label="Facebook"><span aria-hidden="true">f</span></a>
      <a href="#" aria-label="Instagram"><span aria-hidden="true">◎</span></a>
      <a href="#" aria-label="LinkedIn"><span aria-hidden="true">in</span></a>
      <a class="social-wa" href="https://wa.me/919015177475" target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg class="icon-wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </div>
  </div>
  <header class="site-header">
    <a class="brand" href="index.html" aria-label="Mayra Transport AI home">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h2l1.5-5h11l1.5 5H21"/><path d="M5 17a2 2 0 1 0 4 0"/><path d="M15 17a2 2 0 1 0 4 0"/><path d="M7 12V8h7l3 4"/><path d="M9 8V5h4v3"/></svg>
      </span>
      <span><strong>Mayra Transport AI</strong><small>Smart Logistics</small></span>
    </a>
    <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <div class="header-actions">
      <div class="language-menu">
        <button class="language-toggle" id="languageToggle" type="button" aria-label="Choose language" aria-expanded="false"><span>EN</span></button>
        <div class="language-list" id="languageList" role="menu">
          <button type="button" data-language="EN" role="menuitem">English</button>
          <button type="button" data-language="HI" role="menuitem">Hindi</button>
        </div>
      </div>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="index.html" data-nav="home"${navActive("home")}>Home</a>
        <a href="services.html" data-nav="services"${navActive("services")}>Services</a>
        <a href="process.html" data-nav="process"${navActive("process")}>Process</a>
        <a href="fleet.html" data-nav="fleet"${navActive("fleet")}>Fleet</a>
        <a href="contact.html" data-nav="contact"${navActive("contact")}>Contact</a>
      </nav>
      <a class="btn nav-cta" href="contact.html">Get Quote</a>
    </div>
  </header>`;

  const footerHtml = `
  <footer class="site-footer" id="contact">
    <div class="footer-grid">
      <div class="footer-col">
        <strong>Mayra Transport AI</strong>
        <p>AI-assisted logistics, cargo, fleet, and warehousing services for faster business movement.</p>
        <address>Maharashtra, India<br>Phone: +91 90151 77475<br>Email: contact@mayratransport.in</address>
      </div>
      <div class="footer-col">
        <h2>Pages</h2>
        <a href="index.html">Home</a>
        <a href="services.html">Services</a>
        <a href="process.html">Process</a>
        <a href="fleet.html">Fleet</a>
        <a href="track.html">Track Shipment</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-col">
        <h2>Quick Help</h2>
        <a href="contact.html">Book Transport</a>
        <a href="track.html">Track Shipment</a>
        <a href="tel:+919015177475">Call Support</a>
        <a href="https://wa.me/919015177475" target="_blank" rel="noopener">WhatsApp Help</a>
        <a href="mailto:contact@mayratransport.in">Email Us</a>
      </div>
      <form class="footer-col newsletter-form" id="newsletterForm">
        <h2>Newsletter</h2>
        <p>Get route updates, transport offers, and service news.</p>
        <label>Email Address<input type="email" name="newsletterEmail" placeholder="your@email.com" autocomplete="email" required></label>
        <button type="submit">Subscribe</button>
        <span id="newsletterMessage"></span>
      </form>
    </div>
  </footer>
  <div class="copyright-bar">
    <p>Copyright © 2026 Mayra Transport AI. All rights reserved.</p>
    <p>Company: Mayra Transport AI | Developer: Codex Demo</p>
  </div>`;

  const headerRoot = document.createElement("div");
  headerRoot.id = "site-chrome-header";
  headerRoot.innerHTML = headerHtml;
  document.body.insertBefore(headerRoot, document.body.firstChild);

  const footerRoot = document.createElement("div");
  footerRoot.id = "site-chrome-footer";
  footerRoot.className = "site-bottom";
  footerRoot.innerHTML = footerHtml;

  const main = document.querySelector("main");
  if (main) {
    main.insertAdjacentElement("afterend", footerRoot);
  } else {
    document.body.appendChild(footerRoot);
  }
})();
