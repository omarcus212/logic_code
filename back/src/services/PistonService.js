import { VM } from 'vm2';
import { execSync } from 'child_process';
import { unlinkSync, writeFileSync } from 'fs';
import { join } from 'path';

export const PistonService = {
  async execute(code, language) {
    try {
      if (language === 'javascript' || language === 'js') {
        return this.executeJavaScript(code);
      }

      if (language === 'php') {
        return this.executePhp(code);
      }

      return {
        success: false,
        output: null,
        error: `Unsupported language: ${language}`
      };
    } catch (error) {
      console.error('Execution error:', error);
      return {
        success: false,
        output: null,
        error: error.message
      };
    }
  },

  async executeJavaScript(code) {
    return new Promise((resolve) => {
      try {
        let output = '';

        const vm = new VM({
          timeout: 5000,
          sandbox: {
            console: {
              log: (...args) => {
                output +=
                  args
                    .map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg)))
                    .join(' ') + '\n';
              }
            }
          }
        });

        vm.run(code);

        resolve({
          success: true,
          output: output.trim(),
          error: ''
        });
      } catch (error) {
        resolve({
          success: false,
          output: null,
          error: error.message
        });
      }
    });
  },

  async executePhp(code) {
    return new Promise((resolve) => {
      try {
        const tempFile = join(process.cwd(), `temp_${Date.now()}.php`);
        writeFileSync(tempFile, code);

        const output = execSync(`php ${tempFile}`, {
          timeout: 5000,
          encoding: 'utf-8'
        });

        unlinkSync(tempFile);

        resolve({
          success: true,
          output: output.trim(),
          error: ''
        });
      } catch (error) {
        resolve({
          success: false,
          output: null,
          error: error.message
        });
      }
    });
  }
};

