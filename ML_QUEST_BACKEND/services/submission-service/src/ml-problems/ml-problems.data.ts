import { MLTaskType } from '../ml/types';
import { CAP555_PROBLEMS } from './cap555-problems.data';

export interface MLTestCase {
    id: string;
    description: string;
    expectedOutput: string;   // shown to the user — what their code must produce
    isHidden?: boolean;
    check:
    | { type: 'stdout_contains'; value: string }
    | { type: 'metric_gte'; metricLabel: string; threshold: number }
    | { type: 'metric_lte'; metricLabel: string; threshold: number };
}

export interface MLTestCaseResult {
    id: string;
    description: string;
    expectedOutput: string;
    passed: boolean;
    actualHint?: string;
}

export interface MLProblem {
    id: string;
    title: string;
    slug: string;
    description: string;
    taskType: MLTaskType;
    difficulty: 'easy' | 'medium' | 'hard';
    tags: string[];
    starterCode: string;
    evaluationCriteria: string[];
    hints: string[];
    testCases: MLTestCase[];
}

export const ML_PROBLEMS: MLProblem[] = [...CAP555_PROBLEMS];

// ── Test case runner (used by ml-submission.service.ts) ─────────────────────

export function runMLTestCases(
    testCases: MLTestCase[],
    stdout: string,
    metrics: Array<{ label: string; value: string | number }>
): MLTestCaseResult[] {
    return testCases.map((tc) => {
        let passed = false;
        let actualHint: string | undefined;

        const { check } = tc;

        if (check.type === 'stdout_contains') {
            passed = stdout.includes(check.value);
            if (!passed) actualHint = `Expected stdout to contain: "${check.value}"`;
        } else if (check.type === 'metric_gte' || check.type === 'metric_lte') {
            const metric = metrics.find(
                (m) => String(m.label).toLowerCase() === check.metricLabel.toLowerCase()
            );
            if (metric) {
                const val = parseFloat(String(metric.value).replace('%', ''));
                const numVal = check.metricLabel.includes('Variance') && String(metric.value).includes('%')
                    ? val / 100
                    : val;
                if (check.type === 'metric_gte') {
                    passed = !isNaN(numVal) && numVal >= check.threshold;
                    if (!passed) actualHint = `Got ${numVal.toFixed(4)}, need ≥ ${check.threshold}`;
                } else {
                    passed = !isNaN(numVal) && numVal <= check.threshold;
                    if (!passed) actualHint = `Got ${numVal.toFixed(4)}, need ≤ ${check.threshold}`;
                }
            } else {
                actualHint = `Metric "${check.metricLabel}" not found in analysis`;
            }
        }

        return { id: tc.id, description: tc.description, expectedOutput: tc.expectedOutput, passed, actualHint };
    });
}
