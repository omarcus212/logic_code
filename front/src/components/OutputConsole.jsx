import { useChallenge } from '../context/ChallengeContext';
import { FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa';

export const OutputConsole = () => {
  const { resultados, carregando } = useChallenge();

  if (carregando) {
    return (
      <div className="output-console loading">
        <FaSpinner className="spin" />
        <p>Executando código...</p>
      </div>
    );
  }

  if (!resultados) {
    return (
      <div className="output-console empty">
        <p>Clique em "Rodar Código" para testar sua solução</p>
      </div>
    );
  }

  return (
    <div className={`output-console ${resultados.passou ? 'success' : 'error'}`}>
      <div className="output-header">
        {resultados.passou ? (
          <>
            <FaCheckCircle />
            <span>{resultados.mensagem}</span>
          </>
        ) : (
          <>
            <FaTimesCircle />
            <span>{resultados.mensagem}</span>
          </>
        )}
      </div>

      <div className="output-results">
        {resultados.resultados.map((r, index) => (
          <div key={index} className={`result-item ${r.passou ? 'passed' : 'failed'}`}>
            <div className="result-header">
              {r.passou ? <FaCheckCircle /> : <FaTimesCircle />}
              <strong>Teste {index + 1}</strong>
              <span className="test-input">Input: {JSON.stringify(r.teste)}</span>
            </div>
            <div className="result-details">
              <div className="expected">
                <strong>Esperado:</strong> {JSON.stringify(r.esperado)}
              </div>
              <div className="received">
                <strong>Recebido:</strong> {JSON.stringify(r.recebido)}
              </div>
              {!r.passou && r.erro && (
                <div className="error-message">
                  <strong>Erro:</strong> {r.erro}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};