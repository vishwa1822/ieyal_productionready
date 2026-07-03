document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('siteFooter');
  if(!el) return;
  el.innerHTML = `
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="logo" style="margin-bottom:14px;display:inline-flex;">
          <span class="logo-mark"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3C7 3 3 6.8 3 11.5c0 2.4 1.1 4.6 2.9 6.1L5 21l3.7-1.6c1 .3 2.1.5 3.3.5 5 0 9-3.8 9-8.5S17 3 12 3z" fill="white"/></svg></span>
          IEYAL Solutions
        </a>
        <p style="font-size:13.5px;color:var(--ink-500);max-width:260px;line-height:1.6;">Empowering businesses everywhere with world-class tech. 80/5, Nethaji Road, Thiruvarur, Tamil Nadu.</p>
        <div class="footer-badges">
          <span class="footer-badge">DPIIT Recognized</span>
          <span class="footer-badge">Meta Business Partner</span>
          <span class="footer-badge">TANSEED 5.0 Winner</span>
        </div>
      </div>
      <div>
        <h4>Products</h4>
        <ul>
          <li><a href="ownchat.html">Ownchat</a></li>
          <li><a href="owncart.html">Owncart</a></li>
          <li><a href="ownrewards.html">OwnRewards</a></li>
          <li><a href="owntask.html">OwnTask</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="industries.html">Solutions</a></li>
          <li><a href="about.html#milestones">Milestones</a></li>
          <li><a href="contact.html">Investors</a></li>
        </ul>
      </div>
      <div>
        <h4>Resources</h4>
        <ul>
          <li><a href="index.html#resources">Blog</a></li>
          <li><a href="index.html#resources">Case Studies</a></li>
          <li><a href="contact.html">Help Center</a></li>
          <li><a href="contact.html">Partners</a></li>
        </ul>
      </div>
      <div>
        <h4>Get Started</h4>
        <a href="contact.html" class="btn-primary" style="padding:11px 20px;font-size:13.5px;margin-bottom:10px;display:inline-flex;">Book a Demo</a>
        <div><a href="contact.html">Talk to Sales</a></div>
        <p style="font-size:12.5px;font-weight:700;color:var(--ink-900);margin-top:18px;">Get Growth Tips Straight to Your Inbox</p>
        <div class="newsletter-row">
          <input type="email" placeholder="Your email" aria-label="Email for newsletter">
          <button type="button">Subscribe</button>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© iEYAL Solutions Pvt Ltd. All rights reserved.</span>
      <span>Privacy Policy · Terms of Service · Cookie Policy</span>
    </div>
  </div>`;
});
