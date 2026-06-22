import { useChallenge } from '../context/ChallengeContext';

export const LanguageSelector = () => {
  const { linguagem, setLinguagem, setCodigo } = useChallenge();

  const trocarLinguagem = (novaLinguagem) => {
    setLinguagem(novaLinguagem);
    setCodigo('');
  };

  return (
    <div className="language-selector">
      <button 
        className={linguagem === 'javascript' ? 'active' : ''}
        onClick={() => trocarLinguagem('javascript')}
      >
        JavaScript
      </button>
      <button 
        className={linguagem === 'php' ? 'active' : ''}
        onClick={() => trocarLinguagem('php')}
      >
        PHP
      </button>
    </div>
  );
};