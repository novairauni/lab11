import SkillList from './SkillList.jsx';
import styles from './ProfileCard.module.css';

function ProfileCard({ name, role, level, isAvailable = true, skills = [], email, onContact, children }) {
  const availabilityClass = isAvailable ? styles.available : styles.unavailable;

  return (
    <article className={`${styles.card} ${availabilityClass}`}>
      <div className={styles.cardTop}>
        <div className={styles.avatar} aria-hidden="true">{name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div>
        <span className={styles.status}>{isAvailable ? 'Available' : 'Not available'}</span>
      </div>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>
      <div className={styles.levelHeading}><span>Overall skill level</span><strong>{level}%</strong></div>
      <div className={styles.levelTrack} role="progressbar" aria-label={`${name} skill level`} aria-valuenow={level} aria-valuemin="0" aria-valuemax="100">
        <div className={styles.levelFill} style={{ width: `${level}%` }} />
      </div>
      <h4 className={styles.skillsHeading}>Skills</h4>
      <SkillList skills={skills} />
      {children && <div className={styles.children}>{children}</div>}
      <div className={styles.cardBottom}>
        <a className={styles.email} href={`mailto:${email}`}>{email}</a>
        <button className={styles.contactButton} type="button" onClick={() => onContact(name)}>Contact</button>
      </div>
    </article>
  );
}

export default ProfileCard;