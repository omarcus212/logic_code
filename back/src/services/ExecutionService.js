import { PistonService } from './PistonService.js';
import { JsonService } from './JsonService.js';

const normalizeLanguage = (language) => {
  if (language === 'js') return 'javascript';
  return language;
};

const buildCodeWithTestInput = (code, language, input) => {
  const normalizedLanguage = normalizeLanguage(language);

  if (normalizedLanguage === 'javascript') {
    return `${code}\nconsole.log(JSON.stringify(tabuada(${input})));`;
  }

  if (normalizedLanguage === 'php') {
    return `<?php\n${code}\necho json_encode(tabuada(${input}));\n?>`;
  }

  return code;
};

const parseOutput = (output) => {
  const trimmed = (output ?? '').trim();

  try {
    return JSON.parse(trimmed);
  } catch {
    return trimmed;
  }
};

const areOutputsEqual = (received, expected) =>
  JSON.stringify(received) === JSON.stringify(expected);

export const ExecutionService = {
  async runChallengeTests(challengeId, userCode, language) {
    const challenge = JsonService.getById(challengeId);

    if (!challenge) {
      return { passed: false, message: 'Challenge not found' };
    }

    const testResults = [];

    for (const testCase of challenge.testCases) {
      const codeToExecute = buildCodeWithTestInput(userCode, language, testCase.input);
      const execution = await PistonService.execute(codeToExecute, language);

      if (!execution.success) {
        testResults.push({
          input: testCase.input,
          passed: false,
          message: 'Execution error',
          error: execution.error || execution.status
        });
        continue;
      }

      const receivedOutput = parseOutput(execution.output);
      const passed = areOutputsEqual(receivedOutput, testCase.expectedOutput);

      testResults.push({
        input: testCase.input,
        passed,
        expected: testCase.expectedOutput,
        received: receivedOutput,
        message: passed
          ? 'Passed!'
          : `Expected ${JSON.stringify(testCase.expectedOutput)} but received ${JSON.stringify(receivedOutput)}`
      });
    }

    const allPassed = testResults.every((r) => r.passed);

    return {
      passed: allPassed,
      message: allPassed
        ? '🎉 Congratulations! All tests passed!'
        : '❌ Some tests failed',
      testResults
    };
  }
};

