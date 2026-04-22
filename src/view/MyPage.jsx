import About from './About';
import Capabilities from './Capabilities';
import Experience from './Experience';
import { profileData } from '../data/profile';
import { FaArrowRight, FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const socialIcons = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
};

export default function MyPage() {
  return (
    <main className="portfolio-shell">
      <nav className="section-padding nav-bar">
        <a href="#home" className="brand heading-font">
          {profileData.navName}
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#experience">Experience</a>
        </div>
      </nav>

      <section id="home" className="section-padding hero-grid">
        <div className="hero-copy">
          <p className="heading-font hero-title">
            <span>{profileData.heroTitleTop}</span>
            <span>{profileData.heroTitleBottom}</span>
          </p>

          <p className="hero-description">{profileData.heroDescription}</p>

          <div className="action-row">
            <a
              className="primary-button heading-font"
              href={profileData.contactHref}
            >
              <span>Contact Me</span>
              <FaArrowRight size={12} />
            </a>

            {profileData.socialLinks.map((link) => {
              const Icon = socialIcons[link.icon];

              return (
                <a
                  key={link.label}
                  className="icon-button"
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src={profileData.heroImage}
            alt={profileData.heroImageAlt}
            className="hero-image"
          />
        </div>
      </section>

      <About />
      <Capabilities />
      <Experience />

      <footer className="section-padding footer">
        <p>{profileData.footerText}</p>
      </footer>
    </main>
  );
}
