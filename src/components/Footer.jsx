import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-900 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">DevOpsHub</h3>
            <p className="text-gray-400">
              Building robust infrastructure for the modern web.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a
                href="#home"
                className="block text-gray-400 hover:text-blue-400"
              >
                Home
              </a>
              <a
                href="#skills"
                className="block text-gray-400 hover:text-blue-400"
              >
                Skills
              </a>
              <a
                href="#about"
                className="block text-gray-400 hover:text-blue-400"
              >
                About
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <p className="text-gray-400">hello@devopshub.com</p>
            <p className="text-gray-400">LinkedIn: @devopshub</p>
            <p className="text-gray-400">GitHub: @devopshub</p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 AAzad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
