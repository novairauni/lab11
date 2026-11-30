import SkillBadge from './SkillBadge.jsx';
import styles from './ProfileCard.module.css';

function SkillList({ skills = [] }) {
  if (skills.length === 0) {
    return <p className={styles.emptySkills}>No skills listed</p>;
  }

  return <div className={styles.skills}>{skills.map((skill) => <SkillBadge key={skill} skill={skill} />)}</div>;
}

export default SkillList;