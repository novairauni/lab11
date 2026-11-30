const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer style={{ padding: '22px 16px', textAlign: 'center', borderTop: '1px solid #e3eaf2', color: '#78879a', fontSize: '12px' }}>
      © {currentYear} Developer Profiles · CS-301L Lab 11
    </footer>
  );
}

export default Footer;