import { categories, difficultyLevels } from '../data/courses';

const RecommendationForm = ({ selectedCategory, setSelectedCategory, selectedDifficulty, setSelectedDifficulty, onRecommend, onReset }) => {
  return (
    <div className="recommendation-form-wrapper">
      <div className="form-card">
        <h2>Find Your Perfect Course</h2>
        <p>Select your interests and level to get personalized recommendations.</p>
        
        <div className="form-group">
          <label htmlFor="category">Interest / Category</label>
          <select 
            id="category" 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">-- Select an Interest --</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="difficulty">Skill Level</label>
          <select 
            id="difficulty" 
            value={selectedDifficulty} 
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            <option value="">-- Select a Skill Level --</option>
            {difficultyLevels.map((lvl, i) => (
              <option key={i} value={lvl}>{lvl}</option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button className="btn-primary" onClick={onRecommend} disabled={!selectedCategory && !selectedDifficulty}>
            Recommend Courses
          </button>
          <button className="btn-secondary" onClick={onReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecommendationForm;
