import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { MLProblem } from './ml-problems.data';
import {
    getAllMLProblems,
    findMLProblem,
    createMLProblem,
    deleteMLProblem,
} from './ml-problems.repository';
import { MLTaskType } from '../ml/types';

const MLTestCaseCheckSchema = z.discriminatedUnion('type', [
    z.object({ type: z.literal('stdout_contains'), value: z.string().min(1) }),
    z.object({ type: z.literal('metric_gte'), metricLabel: z.string().min(1), threshold: z.coerce.number() }),
    z.object({ type: z.literal('metric_lte'), metricLabel: z.string().min(1), threshold: z.coerce.number() }),
]);

const CreateMLProblemSchema = z.object({
    title: z.string().min(3).max(200),
    slug: z
        .string()
        .min(3)
        .max(120)
        .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
    description: z.string().min(10),
    taskType: z.nativeEnum(MLTaskType),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    tags: z.array(z.string().min(1)).min(1).max(12),
    starterCode: z.string().min(5),
    evaluationCriteria: z.array(z.string()).default([]),
    hints: z.array(z.string()).default([]),
    testCases: z
        .array(
            z.object({
                id: z.string().optional(),
                description: z.string().min(1),
                expectedOutput: z.string().min(1),
                isHidden: z.boolean().default(false),
                check: MLTestCaseCheckSchema,
            })
        )
        .min(1),
});

export const mlProblemsRoutes = async (app: FastifyInstance) => {
    // ─── GET /ml-problems ──────────────────────────────────────────────────────
    app.get('/', {
        handler: async (request, reply) => {
            const { taskType, difficulty, search } = request.query as {
                taskType?: MLTaskType;
                difficulty?: 'easy' | 'medium' | 'hard';
                search?: string;
            };

            let problems: MLProblem[] = await getAllMLProblems(app.db);

            if (taskType) {
                problems = problems.filter((p) => p.taskType === taskType);
            }

            if (difficulty) {
                problems = problems.filter((p) => p.difficulty === difficulty);
            }

            if (search) {
                const q = search.toLowerCase();
                problems = problems.filter(
                    (p) =>
                        p.title.toLowerCase().includes(q) ||
                        p.description.toLowerCase().includes(q) ||
                        p.tags.some((t) => t.toLowerCase().includes(q))
                );
            }

            const list = problems.map(({ starterCode: _s, hints: _h, evaluationCriteria: _e, ...rest }) => rest);
            return reply.send({ success: true, data: { problems: list, total: list.length } });
        },
    });

    // ─── GET /ml-problems/task-types ───────────────────────────────────────────
    app.get('/task-types', {
        handler: async (_request, reply) => {
            const types = Object.values(MLTaskType);
            return reply.send({ success: true, data: types });
        },
    });

    // ─── POST /ml-problems (Admin / Editor only) ────────────────────────────────
    app.post('/', {
        preHandler: [app.authenticate, app.requireRole(['admin', 'editor'])],
        handler: async (request, reply) => {
            const parsed = CreateMLProblemSchema.safeParse(request.body);
            if (!parsed.success) {
                return reply.status(400).send({
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: parsed.error.issues.map((i) => i.message).join(', '),
                    },
                });
            }

            const data = parsed.data;
            const existing = await findMLProblem(app.db, data.slug);
            if (existing) {
                return reply.status(409).send({
                    success: false,
                    error: { code: 'CONFLICT', message: 'An ML problem with this slug already exists' },
                });
            }

            const testCases = data.testCases.map((tc, idx) => ({
                id: tc.id || `tc-${idx + 1}`,
                description: tc.description,
                expectedOutput: tc.expectedOutput,
                isHidden: tc.isHidden ?? false,
                check: tc.check,
            }));

            const created = await createMLProblem(app.db, {
                ...data,
                testCases,
            });

            return reply.status(201).send({ success: true, data: created });
        },
    });

    // ─── DELETE /ml-problems/:id (Admin / Editor only) ─────────────────────────
    app.delete('/:id', {
        preHandler: [app.authenticate, app.requireRole(['admin', 'editor'])],
        handler: async (request, reply) => {
            const { id } = request.params as { id: string };
            const deleted = await deleteMLProblem(app.db, id);
            if (!deleted) {
                return reply.status(404).send({
                    success: false,
                    error: { code: 'NOT_FOUND', message: 'Custom ML problem not found' },
                });
            }
            return reply.send({ success: true, data: { deleted: true } });
        },
    });

    // ─── GET /ml-problems/:id ──────────────────────────────────────────────────
    app.get('/:id', {
        handler: async (request, reply) => {
            const { id } = request.params as { id: string };
            const problem = await findMLProblem(app.db, id);

            if (!problem) {
                return reply.status(404).send({
                    success: false,
                    error: { code: 'NOT_FOUND', message: 'ML problem not found' },
                });
            }

            return reply.send({ success: true, data: problem });
        },
    });

    // ─── GET /ml-problems/:id/recommendation ───────────────────────────────────
    app.get('/:id/recommendation', {
        handler: async (request, reply) => {
            const { id } = request.params as { id: string };
            const all = await getAllMLProblems(app.db);
            const currentProblem = all.find((p) => p.id === id || p.slug === id);

            if (!currentProblem) {
                return reply.status(404).send({
                    success: false,
                    error: { code: 'NOT_FOUND', message: 'ML problem not found' },
                });
            }

            let recommendation =
                all.find((p) => p.taskType === currentProblem.taskType && p.id !== currentProblem.id) ||
                all.find((p) => p.difficulty === currentProblem.difficulty && p.id !== currentProblem.id) ||
                all.find((p) => p.id !== currentProblem.id);

            if (!recommendation) {
                return reply.status(404).send({
                    success: false,
                    error: { code: 'NOT_FOUND', message: 'No recommendation available' },
                });
            }

            const { starterCode: _s, hints: _h, evaluationCriteria: _e, ...rest } = recommendation;
            return reply.send({ success: true, data: rest });
        },
    });
};
