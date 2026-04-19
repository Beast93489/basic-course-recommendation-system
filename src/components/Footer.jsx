import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>Built with <Heart size={16} className="icon-heart" /> for students.</p>
        <p className="sub-footer">Basic Course Recommendation System &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
