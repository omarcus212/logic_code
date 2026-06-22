import { useChallenge } from '../context/ChallengeContext';
import { execucaoService } from '../services/api';
import { FaPlay } from 'react-icons/fa';

export const RunButton = () => {
  const { desafioAtual, codigo, linguagem, setCarregando, setResultados } = useChallenge();

  const executar = async () => {
    if (!codigo.trim()) {
      alert('Escreva algum código antes de executar!');
      return;
    }

    setCarregando(true);
    setResultados(null);

    try {
      const response = await execucaoService.executar(desafioAtual.id, codigo, linguagem);
      setResultados(response.data);
    } catch (error) {
      console.error('Erro ao executar:', error);
      setResultados({
        passou: false,
        mensagem: 'Erro ao executar o código',
        resultados: []
      });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <button className="run-button" onClick={executar}>
      <FaPlay />
      Rodar Código
    </button>
  );
};