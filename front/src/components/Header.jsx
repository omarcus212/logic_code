import { useChallenge } from '../context/ChallengeContext';
import { FaCode } from 'react-icons/fa';

export const Header = () => {
  const { desafios, desafioAtual, selecionarDesafio } = useChallenge();

  return (
    <header className="header">
      <div className="header-logo">
        <FaCode />
        <h1>Plataforma de Lógica</h1>
      </div>
      
      <div className="header-selector">
        <label>Desafio:</label>
        <select 
          value={desafioAtual?.id || ''}
          onChange={(e) => selecionarDesafio(parseInt(e.target.value))}
        >
          {desafios.map(d => (
            <option key={d.id} value={d.id}>
              #{d.id} - {d.titulo}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};