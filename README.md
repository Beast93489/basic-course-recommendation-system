# Course Recommendation System

A modern, responsive, and easy-to-use web application built with React and Vite that provides intelligent course recommendations based on user preferences.

## 🚀 Features

- **Personalized Recommendations**: Get course suggestions tailored to your selected category, preferred difficulty, and specific interests tags.
- **Rule-Based Engine**: Calculates a "Match Score" based on:
  - Exact category match
  - Difficulty level alignment
  - Tag matches
  - Base course rating
- **Modern User Interface**: A visually appealing, premium UI built using modern design principles (gradients, glassmorphism, responsive grids, and crisp typography).
- **Interactive "Top Rated" Section**: Browse the highest-rated courses when you aren't searching.
- **Reset Functionality**: Quickly clear your preferences and start over with a single click.

## 🛠️ Technology Stack

- **Frontend**: React 19
- **Build Tool**: Vite (Lightning fast HMR & optimizations)
- **Styling**: Vanilla CSS (Tailored custom properties, responsive design)
- **Icons**: Lucide React

## 📦 Installation & Setup

To get this project up and running on your local machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Beast93489/basic-course-recommendation-system.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd basic-course-recommendation-system/course-recommender
   ```

3. **Install the dependencies:**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **View the application:**
   Open your browser and navigate to the URL provided in your terminal (usually `http://localhost:5173` or `http://localhost:5174`).

## 💡 How it Works

The application does not require a complex backend or database, making it extremely lightweight and perfect for a quick demo:
1. A predefined dataset of 15-20 diverse courses is stored directly in the frontend.
2. The user fills out a recommendation form indicating what they are looking for.
3. Upon clicking submit, a lightweight rule-based recommendation logic function iterates through the dataset and assigns points to courses based on matching constraints.
4. The courses with the highest match scores are beautifully presented as recommendation results!

## 📄 Scripts

- `npm run dev`: Starts the local development server.
- `npm run build`: Bundles the app into static files for production deployment inside the `dist` folder.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to find and fix code quality issues.
