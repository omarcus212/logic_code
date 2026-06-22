import { useChallenge } from '../context/ChallengeContext';

export const LanguageSelector = () => {
  const { language, setLanguage, setCode } = useChallenge();

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setCode('');
  };

  return (
    <div className="language-selector">
      <button 
        className={language === 'javascript' ? 'active' : ''}
        onClick={() => changeLanguage('javascript')}

      >
        JavaScript
      </button>
      <button 
        className={language === 'php' ? 'active' : ''}
        onClick={() => changeLanguage('php')}

      >
        PHP
      </button>
    </div>
  );
};