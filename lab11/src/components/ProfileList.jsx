import ProfileCard from './ProfileCard.jsx';
import styles from './ProfileList.module.css';

function ProfileList({ profiles, onContact }) {
  return (
    <section className={styles.section} aria-labelledby="profiles-heading">
      <div className={styles.headingRow}>
        <div>
          <p className={styles.kicker}>THE DIRECTORY</p>
          <h2 id="profiles-heading">Developer community</h2>
          <p className={styles.description}>Explore skills, availability and contact details.</p>
        </div>
        <span className={styles.count}>{profiles.length} developers</span>
      </div>
      <div className={styles.grid}>
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            role={profile.role}
            level={profile.level}
            isAvailable={profile.isAvailable}
            skills={profile.skills}
            email={profile.email}
            onContact={onContact}
          >
            {profile.id === 1 ? <p>★ Mentor of the month</p> : null}
          </ProfileCard>
        ))}
      </div>
    </section>
  );
}

export default ProfileList;