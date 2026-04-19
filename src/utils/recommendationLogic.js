export const getRecommendations = (courses, selectedCategory, selectedDifficulty) => {
  // Map and score
  const scoredCourses = courses.map((course) => {
    let score = 0;

    // +5 if category matches selected interest
    if (selectedCategory && course.category.toLowerCase() === selectedCategory.toLowerCase()) {
      score += 5;
    }

    // +3 if difficulty matches selected level
    if (selectedDifficulty && course.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()) {
      score += 3;
    }

    // +2 if selected interest appears in tags
    if (selectedCategory) {
      const matchTag = course.tags.some(tag => 
        tag.toLowerCase().includes(selectedCategory.toLowerCase()) || 
        selectedCategory.toLowerCase().includes(tag.toLowerCase())
      );
      if (matchTag) {
        score += 2;
      }
    }

    // +1 if rating is 4.5 or higher
    if (course.rating >= 4.5) {
      score += 1;
    }

    return { ...course, recommendationScore: score };
  });

  // Sort by score descending, then rating descending
  scoredCourses.sort((a, b) => {
    if (b.recommendationScore !== a.recommendationScore) {
      return b.recommendationScore - a.recommendationScore;
    }
    return b.rating - a.rating;
  });

  // Return top 5
  return scoredCourses.slice(0, 5);
};
