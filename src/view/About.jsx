import { profileData } from '../data/profile';
import { FaDownload, FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const socialIcons = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
};

export default function About() {
  return (
    <section id="about" className="section-divider">
      <div className="section-padding section-grid">
        <div>
          <h2 className="section-title heading-font">About Me</h2>
        </div>

        <div className="about-copy">
          <p className="about-lead">{profileData.aboutLead}</p>
          <p className="about-body">{profileData.aboutBody}</p>

          <div className="action-row">
            <a
              className="primary-button heading-font"
              href={profileData.resumeHref}
              target="_blank"
              rel="noreferrer"
            >
              <span>Download Resume</span>
              <FaDownload size={12} />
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
      </div>

      <div className="section-padding about-image-block">
        <img
          src={profileData.aboutImage}
          alt={profileData.aboutImageAlt}
          className="about-image"
        />
      </div>
    </section>
  );
}
