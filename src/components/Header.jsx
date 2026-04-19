import { BookOpen } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <BookOpen size={28} className="icon-main" />
          <h1>CourseFinder</h1>
        </div>
        <nav className="nav">
          <a href="#recommendations">Recommendations</a>
          <a href="#top-rated">Top Rated</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
