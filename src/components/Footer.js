import React from 'react';

function Footer() {
  return (
    <footer className="footer text-center">
      <div className="container py-4">
        <p className="mb-0">&copy; 2025 Simple. All rights reserved.</p>
        <div className="mt-2">
          <a href="#" className="text-white me-3"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="text-white me-3"><i className="fab fa-instagram"></i></a>
          <a href="#" className="text-white"><i className="fab fa-twitter"></i></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;