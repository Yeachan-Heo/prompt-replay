export interface PromptTest {
  id: string;
  name: string;
  prompt: string;
  expectedOutput?: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface TestRun {
  id: string;
  testId: string;
  output: string;
  model: string;
  provider: string;
  tokenUsage: {
    input: number;
    output: number;
    total: number;
  };
  latencyMs: number;
  timestamp: string;
}

export interface ComparisonResult {
  testId: string;
  runs: TestRun[];
  diff?: string;
  costComparison?: {
    run1: number;
    run2: number;
  };
}
