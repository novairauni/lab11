import styles from './AboutMe.module.css';

// The date and time are calculated outside the component as required by the lab.
const today = new Date().toLocaleDateString();
const currentHour = new Date().getHours();
const startYear = 2024;
const graduationYear = startYear + 4;
const studentName = 'Novaira Waseem'; // Replace this with your own name before submission.
const department = 'Computer Science';
const semester = 5;
const openToWork = true; // Change to false to capture Task 2's second screenshot, then set back to true.
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'C++', 'Flutter'];

function formatName(name) {
  return name.trim().replace(/\s+/g, ' ');
}

function AboutMe() {
  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <div className={styles.intro}>
        <div>
          <p className={styles.kicker}>INTRODUCTION</p>
          <h2 id="about-heading">About Me</h2>
          <p className={styles.description}>A quick introduction using JSX variables, expressions and conditional rendering.</p>
        </div>
        <span className={styles.date}>Today · {today}</span>
      </div>
      {/* JSX expressions render JavaScript values inside curly braces. */}
      <div className={styles.aboutCard}>
        <div className={styles.avatar} aria-hidden="true">{studentName === 'Your Name' ? 'YN' : studentName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div>
        <div className={styles.details}>
          <h3>{formatName(studentName)}</h3>
          <p>{department} Department <span>·</span> Semester {semester}</p>
          <p className={styles.graduation}>Expected graduation: {graduationYear}</p>
          <p className={styles.greeting}>{currentHour < 12 ? 'Good morning' : 'Good afternoon'}! Welcome to my developer profile.</p>
          {openToWork && <p className={styles.open}>● Open to work</p>}
        </div>
        <div className={styles.skillArea}>
          <h4>My skills</h4>
          <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
        <div className={styles.inlineNote} style={{ backgroundColor: '#edf5ff', color: '#24466e', padding: '12px 14px', borderRadius: '12px' }}>
          Built with React <strong>JSX</strong> · Props · CSS Modules
        </div>
      </div>
    </section>
  );
}

export default AboutMe;