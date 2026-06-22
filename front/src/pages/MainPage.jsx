import { Header } from '../components/Header';
import { ChallengePanel } from '../components/ChallengePanel';
import { LanguageSelector } from '../components/LanguageSelector';
import { CodeEditor } from '../components/CodeEditor';
import { RunButton } from '../components/RunButton';
import { OutputConsole } from '../components/OutputConsole';

export const MainPage = () => {
  return (
    <div className="main-page">
      <Header />
      
      <div className="main-content">
        <ChallengePanel />
        
        <div className="editor-panel">
          <div className="editor-toolbar">
            <LanguageSelector />
            <RunButton />
          </div>
          
          <CodeEditor />
          <OutputConsole />
        </div>
      </div>
    </div>
  );
};