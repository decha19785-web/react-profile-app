import { profileData } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="section-divider">
      <div className="section-padding section-grid experience-grid">
        <div>
          <h2 className="section-title heading-font">My Experience</h2>
        </div>

        <div className="experience-list">
          {profileData.experiences.map((item) => (
            <article key={`${item.role}-${item.period}`} className="experience-item">
              <div className="experience-header">
                <h3>{item.role}</h3>
                <p>{item.period}</p>
              </div>
              <p className="experience-description">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
