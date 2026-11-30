import Header from './components/Header.jsx';
import AboutMe from './components/AboutMe.jsx';
import ProfileList from './components/ProfileList.jsx';
import Footer from './components/Footer.jsx';
import { profiles } from './data/profiles.js';

function App() {
  const handleContact = (name) => {
    alert(`Contacting ${name}`);
  };

  // App only composes the page components; layout and styling live in those components.
  return (
    <>
      <Header />
      <AboutMe />
      <ProfileList profiles={profiles} onContact={handleContact} />
      <Footer />
    </>
  );
}

export default App;