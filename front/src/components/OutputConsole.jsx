import { useChallenge } from '../context/ChallengeContext';
import { FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa';

export const OutputConsole = () => {
  const { executionResults, isLoading } = useChallenge();

  if (isLoading) {
    return (
      <div className="output-console loading">
        <FaSpinner className="spin" />
        <p>Executing code...</p>
      </div>
    );
  }

  if (!executionResults) {
    return (
      <div className="output-console empty">
        <p>Click "Run Code" to test your solution</p>
      </div>
    );
  }

  return (
    <div className={`output-console ${executionResults.passed ? 'success' : 'error'}`}>
      <div className="output-header">
        {executionResults.passed ? (
          <>
            <FaCheckCircle />
            <span>{executionResults.message}</span>
          </>
        ) : (
          <>
            <FaTimesCircle />
            <span>{executionResults.message}</span>
          </>
        )}
      </div>

      <div className="output-results">
        {executionResults.testResults.map((r, index) => (
          <div key={index} className={`result-item ${r.passed ? 'passed' : 'failed'}`}>
            <div className="result-header">
              {r.passed ? <FaCheckCircle /> : <FaTimesCircle />}
              <strong>Test {index + 1}</strong>
              <span className="test-input">Input: {JSON.stringify(r.input)}</span>
            </div>

            <div className="result-details">
              <div className="expected">
                <strong>Expected:</strong> {JSON.stringify(r.expected)}
              </div>
              <div className="received">
                <strong>Received:</strong> {JSON.stringify(r.received)}
              </div>

              {!r.passed && r.error && (
                <div className="error-message">
                  <strong>Error:</strong> {r.error}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

