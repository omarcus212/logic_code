import { PistonService } from './PistonService.js';
import { JsonService } from './JsonService.js';

export const ExecutionService = {
  async testarCodigo(idDesafio, codigoUsuario, linguagem) {
    const desafio = JsonService.buscarPorId(idDesafio);
    
    if (!desafio) {
      return { passou: false, mensagem: 'Desafio não encontrado' };
    }

    const resultados = [];

    // Testa cada caso de teste
    for (const teste of desafio.casosDeTeste) {
      const codigoComTeste = this.criarCodigoComTeste(codigoUsuario, linguagem, teste.input);
      
      const execucao = await PistonService.executar(codigoComTeste, linguagem);
      
      if (!execucao.sucesso) {
        resultados.push({
          teste: teste.input,
          passou: false,
          mensagem: 'Erro de execução',
          erro: execucao.erro || execucao.status
        });
        continue;
      }

      // Compara o output com o esperado
      const outputRecebido = this.parsearOutput(execucao.output);
      const passou = JSON.stringify(outputRecebido) === JSON.stringify(teste.outputEsperado);

      resultados.push({
        teste: teste.input,
        passou,
        esperado: teste.outputEsperado,
        recebido: outputRecebido,
        mensagem: passou ? 'Passou!' : `Esperava ${JSON.stringify(teste.outputEsperado)} mas recebeu ${JSON.stringify(outputRecebido)}`
      });
    }

    const todosPassaram = resultados.every(r => r.passou);

    return {
      passou: todosPassaram,
      mensagem: todosPassaram ? '🎉 Parabéns! Todos os testes passaram!' : '❌ Alguns testes falharam',
      resultados
    };
  },

  criarCodigoComTeste(codigoUsuario, linguagem, input) {
    if (linguagem === 'javascript' || linguagem === 'js') {
      return `${codigoUsuario}\nconsole.log(JSON.stringify(tabuada(${input})));`;
    } else if (linguagem === 'php') {
      return `<?php\n${codigoUsuario}\necho json_encode(tabuada(${input}));\n?>`;
    }
    return codigoUsuario;
  },

  parsearOutput(output) {
    try {
      return JSON.parse(output.trim());
    } catch {
      return output.trim();
    }
  }
};