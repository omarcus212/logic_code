import Editor from '@monaco-editor/react';
import { useChallenge } from '../context/ChallengeContext';

export const CodeEditor = () => {
  const { language, code, setCode } = useChallenge();


  return (
    <div className="code-editor">
      <Editor
        height="100%"
        language={language}

        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || '')}

        options={{
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          wordWrap: 'on'
        }}
      />
    </div>
  );
};