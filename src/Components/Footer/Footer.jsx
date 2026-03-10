import { Twitter, Linkedin, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0d1117] text-gray-300 mt-10">
      <div className="max-w-[1250px] mx-auto px-6 py-12">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          
          <div >
            <h2 className="text-white font-bold text-lg mb-3">CS — Ticket System</h2>
            <p className="text-sm text-gray-400 leading-relaxed hover:text-white transition-colors">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
              when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a className="hover:text-white transition-colors">About Us</a></li>
              <li><a className="hover:text-white transition-colors">Our Mission</a></li>
              <li><a className="hover:text-white transition-colors">Contact Sales</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a className="hover:text-white transition-colors">Products & Services</a></li>
              <li><a className="hover:text-white transition-colors">Customer Stories</a></li>
              <li><a className="hover:text-white transition-colors">Download Apps</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Information</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a className="hover:text-white transition-colors">Join Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Social Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="https://www.twitter.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Twitter size={15} /> @CS — Ticket System
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Linkedin size={15} /> @CS — Ticket System
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Facebook size={15} /> @CS — Ticket System
                </a>
              </li>
              <li>
                <a href="https://www.gmali.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail size={15} /> support@cst.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="max-w-[1250px] mx-auto px-6 py-4 text-center text-sm text-gray-500">
          © 2025 CS — Ticket System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;