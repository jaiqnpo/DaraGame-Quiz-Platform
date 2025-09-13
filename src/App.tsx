import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import TeacherDashboard from './screens/TeacherDashboard';
import QuizScreen from './screens/QuizScreen';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

const App = () => {
  return (
    <Router>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/quiz/:id" element={<QuizScreen />} />
          {/* Add more routes as needed */}
        </Routes>
      </ErrorBoundary>
    </Router>
  );
};

export default App;