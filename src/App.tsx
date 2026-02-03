import { Routes, Route } from 'react-router-dom';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticlePage } from './pages/ArticlePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<ArticlesPage />} />
      <Route path="/articulo/:slug" element={<ArticlePage />} />
    </Routes>
  );
}

export default App;
