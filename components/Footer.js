export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', marginTop: '4rem', padding: '3rem 0', backgroundColor: 'var(--surface-color)' }}>
      <div className="container flex flex-col items-center justify-center gap-4">
        <h3 className="text-gradient" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>GeneralStore</h3>
        <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} GeneralStore. All rights reserved.</p>
        <div className="flex gap-4" style={{ color: 'var(--text-secondary)' }}>
          <a href="#" style={{ textDecoration: 'underline' }}>Privacy Policy</a>
          <a href="#" style={{ textDecoration: 'underline' }}>Terms of Service</a>
          <a href="#" style={{ textDecoration: 'underline' }}>Contact Us</a>
        </div>
      </div>
    </footer>
  );
}
