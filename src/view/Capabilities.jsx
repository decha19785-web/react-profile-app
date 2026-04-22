import { profileData } from '../data/profile';

export default function Capabilities() {
  return (
    <section id="capabilities" className="section-divider">
      <div className="section-padding section-grid capabilities-grid">
        <div>
          <h2 className="section-title heading-font">My Capabilities</h2>
        </div>

        <div className="capabilities-copy">
          <p>{profileData.capabilitiesDescription}</p>

          <div className="capability-list">
            {profileData.capabilities.map((item) => (
              <span key={item} className="capability-pill heading-font">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
