import { useChallenge } from '../context/ChallengeContext';
import { FaCode } from 'react-icons/fa';

export const Header = () => {
  const { challenges, activeChallenge, selectChallenge } = useChallenge();

  return (
    <header className="header">
      <div className="header-logo">
        <FaCode />
        <h1>Plataforma de Lógica</h1>
      </div>
      
      <div className="header-selector">
        <label>Desafio:</label>
        <select 
          value={activeChallenge?.id || ''}
          onChange={(e) => selectChallenge(parseInt(e.target.value))}
        >
          {challenges.map(d => (
            <option key={d.id} value={d.id}>
              #{d.id} - {d.titulo}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
};