import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import TeacherDashboard from './screens/TeacherDashboard';
import QuizCard from './components/QuizCard';
import './index.css';

const AppOptimized = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={HomeScreen} />
        <Route path="/teacher" component={TeacherDashboard} />
        <Route path="/quiz/:id" component={QuizCard} />
      </Switch>
    </Router>
  );
};

export default AppOptimized;