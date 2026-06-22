import { useChallenge } from '../context/ChallengeContext';
import { FaBook } from 'react-icons/fa';

export const ChallengePanel = () => {
  const { desafioAtual } = useChallenge();

  if (!desafioAtual) {
    return <div className="challenge-panel">Carregando...</div>;
  }

  return (
    <div className="challenge-panel">
      <div className="challenge-header">
        <FaBook />
        <h2>{desafioAtual.titulo}</h2>
      </div>
      
      <div className="challenge-content">
        <pre className="challenge-description">
          {desafioAtual.descricao}
        </pre>
      </div>

      <div className="challenge-tests">
        <h3>Casos de Teste</h3>
        {desafioAtual.casosDeTeste.map((teste, index) => (
          <div key={index} className="test-case">
            <div className="test-input">
              <strong>Input:</strong> {JSON.stringify(teste.input)}
            </div>
            <div className="test-output">
              <strong>Output Esperado:</strong> {JSON.stringify(teste.outputEsperado)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};