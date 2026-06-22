import { createContext, useContext, useState, useEffect } from 'react';
import { desafiosService } from '../services/api';

const ChallengeContext = createContext();

export const ChallengeProvider = ({ children }) => {
  const [desafios, setDesafios] = useState([]);
  const [desafioAtual, setDesafioAtual] = useState(null);
  const [linguagem, setLinguagem] = useState('javascript');
  const [codigo, setCodigo] = useState('');
  const [resultados, setResultados] = useState(null);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    carregarDesafios();
  }, []);

  const carregarDesafios = async () => {
    try {
      const response = await desafiosService.listar();
      setDesafios(response.data);
      if (response.data.length > 0) {
        setDesafioAtual(response.data[0]);
      }
    } catch (error) {
      console.error('Erro ao carregar desafios:', error);
    }
  };

  const selecionarDesafio = (id) => {
    const desafio = desafios.find(d => d.id === id);
    setDesafioAtual(desafio);
    setResultados(null);
    setCodigo('');
  };

  return (
    <ChallengeContext.Provider value={{
      desafios,
      desafioAtual,
      linguagem,
      setLinguagem,
      codigo,
      setCodigo,
      resultados,
      setResultados,
      carregando,
      setCarregando,
      selecionarDesafio
    }}>
      {children}
    </ChallengeContext.Provider>
  );
};

export const useChallenge = () => useContext(ChallengeContext);