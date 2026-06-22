import { VM } from 'vm2';
import { execSync } from 'child_process';
import { writeFileSync, unlinkSync } from 'fs';
import { join } from 'path';

export const PistonService = {
  async executar(codigo, linguagem) {
    try {
      if (linguagem === 'javascript' || linguagem === 'js') {
        return await this.executarJavaScript(codigo);
      } else if (linguagem === 'php') {
        return await this.executarPHP(codigo);
      } else {
        return {
          sucesso: false,
          output: null,
          erro: `Linguagem não suportada: ${linguagem}`
        };
      }
    } catch (error) {
      console.error('Erro ao executar código:', error);
      return {
        sucesso: false,
        output: null,
        erro: error.message
      };
    }
  },

  async executarJavaScript(codigo) {
    return new Promise((resolve) => {
      try {
        let output = '';
        
        // Cria um sandbox seguro
        const vm = new VM({
          timeout: 5000, // 5 segundos de timeout
          sandbox: {
            console: {
              log: (...args) => {
                output += args.map(arg => 
                  typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
                ).join(' ') + '\n';
              }
            }
          }
        });

        // Executa o código
        vm.run(codigo);

        resolve({
          sucesso: true,
          output: output.trim(),
          erro: ''
        });
      } catch (error) {
        resolve({
          sucesso: false,
          output: null,
          erro: error.message
        });
      }
    });
  },

  async executarPHP(codigo) {
    return new Promise((resolve) => {
      try {
        // Cria um arquivo temporário
        const arquivoTemp = join(process.cwd(), `temp_${Date.now()}.php`);
        writeFileSync(arquivoTemp, codigo);

        // Executa o PHP
        const output = execSync(`php ${arquivoTemp}`, {
          timeout: 5000,
          encoding: 'utf-8'
        });

        // Remove o arquivo temporário
        unlinkSync(arquivoTemp);

        resolve({
          sucesso: true,
          output: output.trim(),
          erro: ''
        });
      } catch (error) {
        resolve({
          sucesso: false,
          output: null,
          erro: error.message
        });
      }
    });
  }
};