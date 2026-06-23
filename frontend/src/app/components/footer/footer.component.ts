import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h3 class="brand-name">Umar Shaikh</h3>
            <p class="brand-tagline">Full Stack Developer</p>
            <p class="brand-desc">Building digital experiences with code, creativity, and passion.</p>
            <div class="social-links">
              <a href="https://github.com/umar-shaikh" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i class="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/umarshaikh" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i class="fab fa-linkedin"></i>
              </a>
              <a href="https://twitter.com/umarshayikh" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i class="fab fa-twitter"></i>
              </a>
              <!-- <a href="mailto:umarshayikh@gmail.com" aria-label="Email">
                <i class="fas fa-envelope"></i> -->
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=umarshayikh@gmail.com"
                 target="_blank">
                        <i class="fas fa-envelope"></i>
                      </a>
             
            </div>
          </div>

          <div class="footer-nav">
            <h4>Navigation</h4>
            <ul>
              <li><a routerLink="/">Home</a></li>
              <li><a routerLink="/projects">Projects</a></li>
              <li><a routerLink="/about">About</a></li>
              <li><a routerLink="/contact">Contact</a></li>
            </ul>
          </div>

          <div class="footer-contact">
            <h4>Get In Touch</h4>
            <ul>
              <li><i class="fas fa-envelope"></i> umar.shayikh&#64;gmail.com</li>
              <li><i class="fas fa-phone"></i> +91 9370939049</li>
              <li><i class="fas fa-map-marker-alt"></i> Pune, India</li>
            </ul>
          </div>

          <div class="footer-tech">
            <h4>Tech Stack</h4>
            <div class="tech-tags">
              <span>.NET</span>
              <span>PHP</span>
              <span>Angular</span>
              <span>MySQL</span>
              
              <span>Azure</span>
              <span>MSSQL Server</span>
              <span>TypeScript</span>
               <span>Laravel</span>
              
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p class="copyright"> 2025 Umar Shaikh. All rights reserved.</p>
         
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--color-bg-secondary);
      border-top: 1px solid var(--color-border);
      padding: var(--space-2xl) 0 var(--space-lg);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1.5fr 1fr;
      gap: var(--space-xl);
      margin-bottom: var(--space-xl);
    }

    .footer-brand h3 {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 700;
      margin-bottom: var(--space-xs);
      background: linear-gradient(135deg, var(--color-text) 0%, var(--color-accent) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .brand-tagline {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-accent);
      margin-bottom: var(--space-md);
    }

    .brand-desc {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: 1.7;
      margin-bottom: var(--space-lg);
    }

    .social-links {
      display: flex;
      gap: var(--space-md);
    }

    .social-links a {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      color: var(--color-text-muted);
      transition: all var(--transition-base);
    }

    .social-links a:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
      transform: translateY(-3px);
    }

    .footer-nav h4,
    .footer-contact h4,
    .footer-tech h4 {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-text);
      margin-bottom: var(--space-lg);
    }

    .footer-nav ul,
    .footer-contact ul {
      list-style: none;
    }

    .footer-nav li,
    .footer-contact li {
      margin-bottom: var(--space-md);
      color: var(--color-text-muted);
      font-size: 0.875rem;
      transition: color var(--transition-fast);
    }

    .footer-nav a {
      color: var(--color-text-muted);
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .footer-nav a:hover {
      color: var(--color-accent);
    }

    .footer-contact li {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }

    .footer-contact i {
      color: var(--color-accent);
      width: 16px;
    }

    .tech-tags {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm);
    }

    .tech-tags span {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      padding: 0.4rem 0.75rem;
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-sm);
      color: var(--color-text-muted);
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: var(--space-lg);
      border-top: 1px solid var(--color-border);
    }

    .copyright {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--color-text-faded);
    }

    .credit {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--color-text-faded);
    }

    .credit i {
      color: var(--color-accent);
    }

    @media (max-width: 1024px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 768px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: var(--space-lg);
      }

      .footer-bottom {
        flex-direction: column;
        gap: var(--space-sm);
        text-align: center;
      }
    }
  `]
})
export class FooterComponent {}
