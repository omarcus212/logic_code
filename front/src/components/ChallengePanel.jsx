import { useChallenge } from '../context/ChallengeContext';
import { FaBook } from 'react-icons/fa';

export const ChallengePanel = () => {
  const { activeChallenge } = useChallenge();

  if (!activeChallenge) {
    return <div className="challenge-panel">Loading...</div>;
  }

  return (
    <div className="challenge-panel">
      <div className="challenge-header">
        <FaBook />
        <h2>{activeChallenge.titulo}</h2>
      </div>

      
      <div className="challenge-content">
        <pre className="challenge-description">
          {activeChallenge.descricao}
        </pre>

      </div>

      <div className="challenge-tests">
        <h3>Test Cases</h3>
        {activeChallenge.casosDeTeste.map((testCase, index) => (

          <div key={index} className="test-case">
            <div className="test-input">
              <strong>Input:</strong> {JSON.stringify(testCase.input)}
            </div>
            <div className="test-output">
              <strong>Expected Output:</strong> {JSON.stringify(testCase.outputEsperado)}
            </div>
          </div>

        ))}
      </div>
    </div>
  );
};