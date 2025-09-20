export default function Footer() {
  return (
    <footer className="bg-green-100 text-green-800 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center border-t border-green-200">
        
        {/* Left Side - Logo / Brand Name + Tagline */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h1 className="text-lg font-bold text-green-700">FlashLearn</h1>
          <p className="text-sm text-green-600">Making learning fun & interactive </p>
        </div>

        {/* Center - Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-green-700 font-medium mb-4 md:mb-0">
          <a href="#" className="hover:underline">About Us</a>
          <a href="#" className="hover:underline">Help Center</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms</a>
        </div>

        {/* Right Side - Social Icons */}
        <div className="flex gap-4">
          <a href="#" aria-label="Facebook" className="hover:text-green-900">
            🌐
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-green-900">
            🐦
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-green-900">
            📸
          </a>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="text-center text-xs text-green-600 border-t border-green-200 py-3">
        © {new Date().getFullYear()} FlashLearn. All rights reserved.
      </div>
    </footer>
  );
}
