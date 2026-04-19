import CourseCard from './CourseCard';
import { courses, categories } from '../data/courses';

export const TopRatedSection = () => {
  const topRated = [...courses].sort((a, b) => b.rating - a.rating).slice(0, 3);
  
  return (
    <section className="top-rated-section" id="top-rated">
      <div className="section-header">
        <h2>Top Rated Courses</h2>
        <p>Highly praised by students around the world.</p>
      </div>
      <div className="courses-grid">
        {topRated.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
};

export const TrendingCategoriesSection = () => {
  return (
    <section className="trending-categories-section">
      <div className="section-header">
        <h2>Trending Categories</h2>
        <p>Explore what everyone is learning today.</p>
      </div>
      <div className="categories-grid">
        {categories.slice(0, 4).map((cat, i) => (
          <div key={i} className="category-card">
            <h3>{cat}</h3>
            <span className="category-card-arrow">→</span>
          </div>
        ))}
      </div>
    </section>
  );
};
