import { Pool } from 'pg';
import { randomUUID } from 'crypto';
import { ML_PROBLEMS, MLProblem, MLTestCase } from './ml-problems.data';
import { MLTaskType } from '../ml/types';

let tableEnsured: Promise<void> | null = null;

export async function ensureMLProblemsTable(db: Pool): Promise<void> {
    if (!tableEnsured) {
        tableEnsured = db
            .query(`
                CREATE TABLE IF NOT EXISTS ml_problems (
                    id                  TEXT PRIMARY KEY,
                    title               TEXT NOT NULL,
                    slug                TEXT UNIQUE NOT NULL,
                    description         TEXT NOT NULL,
                    task_type           TEXT NOT NULL,
                    difficulty          TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
                    tags                TEXT[] NOT NULL DEFAULT '{}',
                    starter_code        TEXT NOT NULL,
                    evaluation_criteria JSONB NOT NULL DEFAULT '[]'::jsonb,
                    hints               JSONB NOT NULL DEFAULT '[]'::jsonb,
                    test_cases          JSONB NOT NULL DEFAULT '[]'::jsonb,
                    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
                );
            `)
            .then(() => undefined)
            .catch((err) => {
                tableEnsured = null;
                throw err;
            });
    }
    return tableEnsured;
}

function mapRowToMLProblem(row: any): MLProblem {
    return {
        id: row.id,
        title: row.title,
        slug: row.slug,
        description: row.description,
        taskType: row.task_type as MLTaskType,
        difficulty: row.difficulty,
        tags: Array.isArray(row.tags) ? row.tags : [],
        starterCode: row.starter_code,
        evaluationCriteria: Array.isArray(row.evaluation_criteria) ? row.evaluation_criteria : [],
        hints: Array.isArray(row.hints) ? row.hints : [],
        testCases: Array.isArray(row.test_cases) ? row.test_cases : [],
    };
}

export async function getAllMLProblems(db: Pool): Promise<MLProblem[]> {
    await ensureMLProblemsTable(db);
    const res = await db.query('SELECT * FROM ml_problems ORDER BY created_at DESC');
    const custom = res.rows.map(mapRowToMLProblem);
    return [...custom, ...ML_PROBLEMS];
}

export async function findMLProblem(db: Pool, idOrSlug: string): Promise<MLProblem | undefined> {
    const builtIn = ML_PROBLEMS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    if (builtIn) return builtIn;

    await ensureMLProblemsTable(db);
    const res = await db.query(
        'SELECT * FROM ml_problems WHERE id = $1 OR slug = $1 LIMIT 1',
        [idOrSlug]
    );
    return res.rows.length > 0 ? mapRowToMLProblem(res.rows[0]) : undefined;
}

export interface CreateMLProblemInput {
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

export async function createMLProblem(db: Pool, input: CreateMLProblemInput): Promise<MLProblem> {
    await ensureMLProblemsTable(db);
    const id = `ml-${randomUUID().slice(0, 8)}`;
    const res = await db.query(
        `INSERT INTO ml_problems (
            id, title, slug, description, task_type, difficulty, tags,
            starter_code, evaluation_criteria, hints, test_cases
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11::jsonb)
        RETURNING *`,
        [
            id,
            input.title,
            input.slug,
            input.description,
            input.taskType,
            input.difficulty,
            input.tags,
            input.starterCode,
            JSON.stringify(input.evaluationCriteria),
            JSON.stringify(input.hints),
            JSON.stringify(input.testCases),
        ]
    );
    return mapRowToMLProblem(res.rows[0]);
}

export async function deleteMLProblem(db: Pool, id: string): Promise<boolean> {
    await ensureMLProblemsTable(db);
    const res = await db.query('DELETE FROM ml_problems WHERE id = $1 OR slug = $1', [id]);
    return (res.rowCount ?? 0) > 0;
}
