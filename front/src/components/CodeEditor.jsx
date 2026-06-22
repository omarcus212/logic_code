import Editor from '@monaco-editor/react';
import { useChallenge } from '../context/ChallengeContext';

export const CodeEditor = () => {
  const { linguagem, codigo, setCodigo } = useChallenge();

  return (
    <div className="code-editor">
      <Editor
        height="100%"
        language={linguagem}
        theme="vs-dark"
        value={codigo}
        onChange={(value) => setCodigo(value || '')}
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