export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <h3>Oluwadamilola Akintokun</h3>
          <p>Full Stack Web Development Student</p>
          <p>RRC Polytech | Winnipeg, Manitoba</p>
        </div>

        <a href="https://github.com/oakintokun" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Oluwadamilola Akintokun. All rights reserved.
      </div>
    </footer>
  );
}
