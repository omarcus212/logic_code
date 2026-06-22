import { useChallenge } from '../context/ChallengeContext';
import { execucaoService } from '../services/api';
import { FaPlay } from 'react-icons/fa';

export const RunButton = () => {
  const { activeChallenge, code, language, setIsLoading, setExecutionResults } = useChallenge();



  const runCode = async () => {
    if (!code.trim()) {
      alert('Write some code before running!');
      return;
    }

    setIsLoading(true);
    setExecutionResults(null);


    try {
      const response = await execucaoService.executar(activeChallenge.id, code, language);
      setExecutionResults(response.data);

    } catch (error) {
      console.error('Execution error:', error);
      setExecutionResults({
        passed: false,
        message: 'Error executing the code',
        testResults: []
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button className="run-button" onClick={runCode}>
      <FaPlay />
      Run Code

    </button>
  );
};

