import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { desafiosService } from '../services/api';

const ChallengeContext = createContext(null);

export const ChallengeProvider = ({ children }) => {
  const [challenges, setChallenges] = useState([]);
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [executionResults, setExecutionResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadChallenges = async () => {
      try {
        const response = await desafiosService.listar();
        if (!isMounted) return;

        setChallenges(response.data);
        if (response.data.length > 0) {
          setActiveChallenge(response.data[0]);
        }
      } catch (error) {
        if (!isMounted) return;
        console.error('Error loading challenges:', error);
      }
    };

    loadChallenges();

    return () => {
      isMounted = false;
    };
  }, []);

  const selectChallenge = (id) => {
    const challenge = challenges.find((d) => d.id === id);
    setActiveChallenge(challenge);
    setExecutionResults(null);
    setCode('');
  };

  const value = useMemo(
    () => ({
      challenges,
      activeChallenge,
      language,
      setLanguage,
      code,
      setCode,
      executionResults,
      setExecutionResults,
      isLoading,
      setIsLoading,
      selectChallenge
    }),
    [
      challenges,
      activeChallenge,
      language,
      code,
      executionResults,
      isLoading
    ]
  );

  return <ChallengeContext.Provider value={value}>{children}</ChallengeContext.Provider>;
};

export const useChallenge = () => useContext(ChallengeContext);

