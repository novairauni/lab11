// Five sample developer profiles for demonstrating props and list rendering.
export const profiles = [
  {
    id: 1,
    name: 'Ayesha Khan',
    role: 'Front-End Developer',
    level: 88,
    isAvailable: true,
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    email: 'ayesha@example.com',
  },
  {
    id: 2,
    name: 'Hamza Ali',
    role: 'Back-End Developer',
    level: 76,
    isAvailable: false,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    email: 'hamza@example.com',
  },
  {
    id: 3,
    name: 'Sara Ahmed',
    role: 'UI/UX Designer',
    level: 93,
    isAvailable: true,
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems'],
    email: 'sara@example.com',
  },
  {
    id: 4,
    name: 'Usman Tariq',
    role: 'Full-Stack Developer',
    level: 82,
    isAvailable: true,
    // skills intentionally omitted to demonstrate ProfileCard's default [] value.
    email: 'usman@example.com',
  },
  {
    id: 5,
    name: 'Mariam Noor',
    role: 'Mobile App Developer',
    level: 69,
    isAvailable: false,
    skills: ['Flutter', 'Dart', 'Firebase'],
    email: 'mariam@example.com',
  },
];