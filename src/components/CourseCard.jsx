import { Star, Clock, Trophy, Target, ArrowRight } from 'lucide-react';

const CourseCard = ({ course, isRecommendation }) => {
  return (
    <div className={`course-card ${isRecommendation ? 'highlight' : ''}`}>
      {isRecommendation && (
        <div className="recommendation-badge">
          Match Score: {course.recommendationScore}
        </div>
      )}
      <div className="card-header">
        <span className="category-badge">{course.category}</span>
      </div>
      <div className="card-body">
        <h3>{course.name}</h3>
        <p className="description">{course.description}</p>
        
        <div className="metadata">
          <div className="meta-item">
            <Trophy size={16} className="meta-icon" />
            <span>{course.difficulty}</span>
          </div>
          <div className="meta-item">
            <Star size={16} className="meta-icon star-icon" />
            <span>{course.rating}</span>
          </div>
          <div className="meta-item">
            <Clock size={16} className="meta-icon" />
            <span>{course.duration}</span>
          </div>
        </div>

        <div className="tags">
          {course.tags.map((tag, i) => (
            <span key={i} className="tag">#{tag}</span>
          ))}
        </div>
      </div>
      <div className="card-footer">
        <button className="btn-view">
          View Course <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
