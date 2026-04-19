import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import RecommendationForm from './components/RecommendationForm'
import CourseCard from './components/CourseCard'
import { TopRatedSection, TrendingCategoriesSection } from './components/Sections'
import { courses } from './data/courses'
import { getRecommendations } from './utils/recommendationLogic'
import { Sparkles } from 'lucide-react'
import './App.css'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [recommendations, setRecommendations] = useState(null)

  const handleRecommend = () => {
    if (!selectedCategory && !selectedDifficulty) return
    const results = getRecommendations(courses, selectedCategory, selectedDifficulty)
    setRecommendations(results)
    
    // Scroll to recommendations
    setTimeout(() => {
      document.getElementById('recommendations')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const handleReset = () => {
    setSelectedCategory('')
    setSelectedDifficulty('')
    setRecommendations(null)
  }

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <section className="hero">
          <div className="hero-content">
            <h1>Level Up Your Skills <Sparkles className="hero-icon" /></h1>
            <p className="hero-subtitle">
              Discover the perfect course tailored to your interests and current skill level. 
              Start learning something new today.
            </p>
          </div>
        </section>

        <RecommendationForm 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
          onRecommend={handleRecommend}
          onReset={handleReset}
        />

        {recommendations && (
          <section className="recommendations-section" id="recommendations">
            <div className="section-header">
              <h2>Your Top Matches</h2>
              <p>Based on your selections, we think these are the best fit for you.</p>
            </div>
            
            {recommendations.length > 0 ? (
              <div className="courses-grid">
                {recommendations.map(course => (
                  <CourseCard key={course.id} course={course} isRecommendation={true} />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <h3>Oops! We couldn't find a perfect match.</h3>
                <p>Try selecting a different interest or skill level.</p>
              </div>
            )}
          </section>
        )}

        <TrendingCategoriesSection />
        <TopRatedSection />

      </main>

      <Footer />
    </div>
  )
}

export default App
