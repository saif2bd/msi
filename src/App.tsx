import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { PROJECTS } from './data/projects';
import { RESEARCH_ITEMS } from './data/research';
import { useHashRouter } from './hooks/useHashRouter';
import { useTheme } from './hooks/useTheme';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CVPage } from './pages/CVPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResearchDetailPage } from './pages/ResearchDetailPage';
import { ResearchPage } from './pages/ResearchPage';

export default function App() {
  const { path, navigate } = useHashRouter();
  const { theme, toggleTheme } = useTheme();

  let pageTitle = 'Mohammad Saiful Islam — AI/ML Research & Software Engineering Portfolio';
  let content = <NotFoundPage missingPath={path} navigate={navigate} />;

  if (path === '/') {
    content = <HomePage navigate={navigate} />;
  } else if (path === '/projects') {
    pageTitle = 'Projects — Mohammad Saiful Islam';
    content = <ProjectsPage navigate={navigate} />;
  } else if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '');
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) {
      pageTitle = `${project.shortTitle} — Mohammad Saiful Islam`;
      content = <ProjectDetailPage project={project} navigate={navigate} />;
    } else {
      pageTitle = 'Project Not Found — Mohammad Saiful Islam';
      content = <NotFoundPage missingPath={path} navigate={navigate} />;
    }
  } else if (path === '/research') {
    pageTitle = 'Research & Publications — Mohammad Saiful Islam';
    content = <ResearchPage navigate={navigate} />;
  } else if (path.startsWith('/research/')) {
    const slug = path.replace('/research/', '');
    const item = RESEARCH_ITEMS.find((r) => r.slug === slug);
    if (item) {
      pageTitle = `${item.shortTitle} — Mohammad Saiful Islam`;
      content = <ResearchDetailPage item={item} navigate={navigate} />;
    } else {
      pageTitle = 'Research Entry Not Found — Mohammad Saiful Islam';
      content = <NotFoundPage missingPath={path} navigate={navigate} />;
    }
  } else if (path === '/about') {
    pageTitle = 'About — Mohammad Saiful Islam';
    content = <AboutPage navigate={navigate} />;
  } else if (path === '/contact') {
    pageTitle = 'Contact — Mohammad Saiful Islam';
    content = <ContactPage navigate={navigate} />;
  } else if (path === '/cv') {
    pageTitle = 'Curriculum Vitae — Mohammad Saiful Islam';
    content = <CVPage navigate={navigate} />;
  } else {
    pageTitle = 'Page Not Found — Mohammad Saiful Islam';
  }

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <Layout currentPath={path} navigate={navigate} theme={theme} toggleTheme={toggleTheme}>
      {content}
    </Layout>
  );
}
