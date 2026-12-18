import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DAILY_QUESTS, INITIAL_PROFILE } from './data/mockData';
import { Dashboard } from './pages/Dashboard';
import { LearningPath } from './pages/LearningPath';
import { LessonZero } from './pages/LessonZero';
import { Vocabulary } from './pages/Vocabulary';
import { WritingPractice } from './pages/WritingPractice';

export function App() {
  return (
    <BrowserRouter>
      <Layout profile={INITIAL_PROFILE}>
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard profile={INITIAL_PROFILE} quests={DAILY_QUESTS} />
            }
          />
          <Route path="/path" element={<LearningPath />} />
          <Route path="/lesson/0" element={<LessonZero />} />
          <Route path="/vocab" element={<Vocabulary />} />
          <Route path="/writing" element={<WritingPractice />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
