'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import { mlProblemsApi } from '@/lib/api';
import Navbar from '@/components/layout/Navbar';

type MLTaskType =
    | 'classification'
    | 'regression'
    | 'clustering'
    | 'dimensionality_reduction'
    | 'dataframe_analysis'
    | 'neural_network'
    | 'general';

type CheckType = 'stdout_contains' | 'metric_gte' | 'metric_lte';

interface MLTestCaseForm {
    description: string;
    expectedOutput: string;
    isHidden: boolean;
    checkType: CheckType;
    value: string;
    metricLabel: string;
    threshold: string;
}

const TASK_TYPES: { value: MLTaskType; label: string }[] = [
    { value: 'classification', label: 'Classification' },
    { value: 'regression', label: 'Regression' },
    { value: 'clustering', label: 'Clustering' },
    { value: 'dimensionality_reduction', label: 'Dimensionality Reduction' },
    { value: 'dataframe_analysis', label: 'DataFrame / EDA' },
    { value: 'neural_network', label: 'Neural Network' },
    { value: 'general', label: 'General ML' },
];

const ML_TAGS = [
    'cap555', 'scikit-learn', 'pandas', 'numpy', 'classification',
    'regression', 'clustering', 'pca', 'neural-network', 'pipeline', 'eda', 'metrics',
];

const STEPS = ['Basic Info', 'Code & Hints', 'Test Cases', 'Review'];

const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 16px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8, color: '#e2e8f0',
    fontSize: 14, outline: 'none',
    boxSizing: 'border-box',
};

const textareaStyle: React.CSSProperties = {
    ...inputStyle,
    resize: 'vertical',
    minHeight: 120,
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: 13,
    lineHeight: 1.6,
};

export default function NewMLProblemPage() {
    const router = useRouter();
    const { user, isAuthenticated, _hasHydrated } = useAuthStore();
    const [step, setStep] = useState(0);
    const [tagInput, setTagInput] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [title, setTitle] = useState('');
    const [slug, setSlug] = useState('');
    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
    const [taskType, setTaskType] = useState<MLTaskType>('classification');
    const [tags, setTags] = useState<string[]>(['scikit-learn']);
    const [description, setDescription] = useState('');
    const [starterCode, setStarterCode] = useState(
        `import numpy as np\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\n# Write your ML solution here\n`
    );
    const [criteriaText, setCriteriaText] = useState('Accuracy >= 0.85\nPrint Accuracy: to stdout');
    const [hintsText, setHintsText] = useState('Split data with random_state=42');

    const [testCases, setTestCases] = useState<MLTestCaseForm[]>([
        {
            description: 'Accuracy must be >= 0.85',
            expectedOutput: 'accuracy >= 0.85',
            isHidden: false,
            checkType: 'metric_gte',
            value: '',
            metricLabel: 'accuracy',
            threshold: '0.85',
        },
        {
            description: 'Print Accuracy to stdout',
            expectedOutput: 'Accuracy:',
            isHidden: true,
            checkType: 'stdout_contains',
            value: 'Accuracy:',
            metricLabel: '',
            threshold: '0.80',
        },
    ]);

    useEffect(() => {
        if (!_hasHydrated) return;
        if (!isAuthenticated) { router.push('/auth/login'); return; }
        if (user && user.role !== 'admin' && user.role !== 'editor') router.push('/ml-practice');
    }, [_hasHydrated, isAuthenticated, user, router]);

    useEffect(() => {
        setSlug(
            title
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim()
        );
    }, [title]);

    const addTag = (t: string) => {
        const clean = t.trim().toLowerCase();
        if (clean && !tags.includes(clean)) setTags([...tags, clean]);
        setTagInput('');
    };

    const updateTestCase = (idx: number, patch: Partial<MLTestCaseForm>) => {
        setTestCases((prev) => prev.map((tc, i) => (i === idx ? { ...tc, ...patch } : tc)));
    };

    const addTestCase = () => {
        setTestCases((prev) => [
            ...prev,
            {
                description: '',
                expectedOutput: '',
                isHidden: true,
                checkType: 'stdout_contains',
                value: '',
                metricLabel: 'accuracy',
                threshold: '0.80',
            },
        ]);
    };

    const removeTestCase = (idx: number) => {
        if (testCases.length <= 1) return;
        setTestCases((prev) => prev.filter((_, i) => i !== idx));
    };

    const handleSubmit = async () => {
        setError(null);
        if (!title.trim() || !slug.trim() || !description.trim() || !starterCode.trim()) {
            setError('Title, slug, description, and starter code are required.');
            return;
        }
        if (tags.length === 0) {
            setError('Add at least one tag.');
            return;
        }

        const formattedTestCases = testCases.map((tc, idx) => ({
            id: `tc-${idx + 1}`,
            description: tc.description.trim() || `Test case ${idx + 1}`,
            expectedOutput: tc.expectedOutput.trim() || tc.value.trim() || `${tc.metricLabel} ${tc.threshold}`,
            isHidden: tc.isHidden,
            check:
                tc.checkType === 'stdout_contains'
                    ? { type: 'stdout_contains' as const, value: tc.value }
                    : {
                        type: tc.checkType,
                        metricLabel: tc.metricLabel,
                        threshold: parseFloat(tc.threshold) || 0,
                    },
        }));

        setSubmitting(true);
        try {
            const res = await mlProblemsApi.create({
                title: title.trim(),
                slug: slug.trim(),
                description: description.trim(),
                taskType,
                difficulty,
                tags,
                starterCode,
                evaluationCriteria: criteriaText.split('\n').map((s) => s.trim()).filter(Boolean),
                hints: hintsText.split('\n').map((s) => s.trim()).filter(Boolean),
                testCases: formattedTestCases,
            });
            const createdSlug = res.data?.data?.slug || slug;
            router.push(`/ml-practice/${createdSlug}`);
        } catch (err: any) {
            setError(err.response?.data?.error?.message || err.message || 'Failed to create ML problem');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#080d08', color: '#e2e8f0' }}>
            <Navbar />
            <div style={{ maxWidth: 880, margin: '0 auto', padding: '40px 24px 80px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <div>
                        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: '#a855f7', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
                            Admin • ML Problem Builder
                        </div>
                        <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Create ML Practice Question</h1>
                    </div>
                    <Link href="/admin" style={{ fontSize: 13, color: '#64748b', textDecoration: 'none' }}>
                        ← Back to Admin
                    </Link>
                </div>

                {/* Stepper */}
                <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap' }}>
                    {STEPS.map((label, i) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() => setStep(i)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: 8,
                                cursor: 'pointer',
                                fontSize: 12,
                                fontFamily: "'Space Mono', monospace",
                                background: i === step ? 'rgba(168,85,247,0.18)' : 'rgba(255,255,255,0.03)',
                                border: `1px solid ${i === step ? '#a855f7' : 'rgba(255,255,255,0.08)'}`,
                                color: i === step ? '#e9d5ff' : '#64748b',
                            }}
                        >
                            {i + 1}. {label}
                        </button>
                    ))}
                </div>

                {error && (
                    <div style={{ padding: '12px 16px', marginBottom: 20, borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', fontSize: 13 }}>
                        {error}
                    </div>
                )}

                {step === 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Title *</label>
                            <input style={inputStyle} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Customer Churn Prediction with Random Forest" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Slug *</label>
                            <input style={inputStyle} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="customer-churn-prediction" />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Task Type *</label>
                                <select style={inputStyle} value={taskType} onChange={(e) => setTaskType(e.target.value as MLTaskType)}>
                                    {TASK_TYPES.map((t) => (
                                        <option key={t.value} value={t.value} style={{ background: '#0f172a' }}>{t.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Difficulty *</label>
                                <select style={inputStyle} value={difficulty} onChange={(e) => setDifficulty(e.target.value as 'easy' | 'medium' | 'hard')}>
                                    <option value="easy" style={{ background: '#0f172a' }}>Easy</option>
                                    <option value="medium" style={{ background: '#0f172a' }}>Medium</option>
                                    <option value="hard" style={{ background: '#0f172a' }}>Hard</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Tags</label>
                            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                                <input
                                    style={inputStyle}
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); } }}
                                    placeholder="Add tag and press Enter"
                                />
                                <button type="button" onClick={() => addTag(tagInput)} style={{ padding: '0 16px', borderRadius: 8, background: 'rgba(168,85,247,0.18)', border: '1px solid rgba(168,85,247,0.4)', color: '#e9d5ff', cursor: 'pointer' }}>
                                    Add
                                </button>
                            </div>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                                {tags.map((t) => (
                                    <span key={t} onClick={() => setTags(tags.filter((x) => x !== t))} style={{ padding: '4px 10px', borderRadius: 6, background: 'rgba(0,255,128,0.1)', border: '1px solid rgba(0,255,128,0.3)', color: '#00ff80', fontSize: 12, cursor: 'pointer' }}>
                                        {t} ×
                                    </span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                {ML_TAGS.filter((t) => !tags.includes(t)).map((t) => (
                                    <button key={t} type="button" onClick={() => addTag(t)} style={{ padding: '3px 9px', borderRadius: 6, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#64748b', fontSize: 11, cursor: 'pointer' }}>
                                        + {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Problem Description *</label>
                            <textarea style={{ ...textareaStyle, minHeight: 160 }} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the ML problem, dataset, and expected output..." />
                        </div>
                    </div>
                )}

                {step === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Starter Python Code *</label>
                            <textarea style={{ ...textareaStyle, minHeight: 220 }} value={starterCode} onChange={(e) => setStarterCode(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Evaluation Criteria (one per line)</label>
                            <textarea style={{ ...textareaStyle, minHeight: 90 }} value={criteriaText} onChange={(e) => setCriteriaText(e.target.value)} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, color: '#94a3b8' }}>Hints (one per line)</label>
                            <textarea style={{ ...textareaStyle, minHeight: 90 }} value={hintsText} onChange={(e) => setHintsText(e.target.value)} />
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {testCases.map((tc, idx) => (
                            <div key={idx} style={{ padding: 20, borderRadius: 10, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#a855f7' }}>
                                        Test Case #{idx + 1} ({tc.isHidden ? 'Hidden' : 'Normal'})
                                    </span>
                                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                                        <label style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                                            <input type="checkbox" checked={tc.isHidden} onChange={(e) => updateTestCase(idx, { isHidden: e.target.checked })} />
                                            Hidden test case
                                        </label>
                                        {testCases.length > 1 && (
                                            <button type="button" onClick={() => removeTestCase(idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 12 }}>
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                    <input style={inputStyle} value={tc.description} onChange={(e) => updateTestCase(idx, { description: e.target.value })} placeholder="Description (e.g. Accuracy >= 0.85)" />
                                    <input style={inputStyle} value={tc.expectedOutput} onChange={(e) => updateTestCase(idx, { expectedOutput: e.target.value })} placeholder="Expected output hint" />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 120px', gap: 12 }}>
                                    <select style={inputStyle} value={tc.checkType} onChange={(e) => updateTestCase(idx, { checkType: e.target.value as CheckType })}>
                                        <option value="stdout_contains" style={{ background: '#0f172a' }}>stdout_contains</option>
                                        <option value="metric_gte" style={{ background: '#0f172a' }}>metric_gte (&gt;=)</option>
                                        <option value="metric_lte" style={{ background: '#0f172a' }}>metric_lte (&lt;=)</option>
                                    </select>
                                    {tc.checkType === 'stdout_contains' ? (
                                        <input style={{ ...inputStyle, gridColumn: 'span 2' }} value={tc.value} onChange={(e) => updateTestCase(idx, { value: e.target.value })} placeholder="Substring expected in stdout (e.g. Accuracy:)" />
                                    ) : (
                                        <>
                                            <input style={inputStyle} value={tc.metricLabel} onChange={(e) => updateTestCase(idx, { metricLabel: e.target.value })} placeholder="Metric label (accuracy, f1, R² Score, MAE)" />
                                            <input style={inputStyle} type="number" step="0.01" value={tc.threshold} onChange={(e) => updateTestCase(idx, { threshold: e.target.value })} placeholder="0.85" />
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}

                        <button type="button" onClick={addTestCase} style={{ padding: '12px', borderRadius: 8, background: 'rgba(168,85,247,0.12)', border: '1px dashed rgba(168,85,247,0.4)', color: '#e9d5ff', cursor: 'pointer', fontSize: 13 }}>
                            + Add Another Test Case
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div style={{ padding: 24, borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div><strong>Title:</strong> {title || '—'}</div>
                        <div><strong>Slug:</strong> <code>{slug || '—'}</code></div>
                        <div><strong>Task Type:</strong> {taskType} &nbsp;|&nbsp; <strong>Difficulty:</strong> {difficulty}</div>
                        <div><strong>Tags:</strong> {tags.join(', ')}</div>
                        <div><strong>Test Cases:</strong> {testCases.length} ({testCases.filter((t) => !t.isHidden).length} normal, {testCases.filter((t) => t.isHidden).length} hidden)</div>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
                    <button
                        type="button"
                        disabled={step === 0}
                        onClick={() => setStep((s) => Math.max(0, s - 1))}
                        style={{ padding: '12px 24px', borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', cursor: step === 0 ? 'not-allowed' : 'pointer', opacity: step === 0 ? 0.4 : 1 }}
                    >
                        ← Previous
                    </button>

                    {step < STEPS.length - 1 ? (
                        <button
                            type="button"
                            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                            style={{ padding: '12px 24px', borderRadius: 8, background: '#a855f7', border: 'none', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                        >
                            Next →
                        </button>
                    ) : (
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={handleSubmit}
                            style={{ padding: '12px 28px', borderRadius: 8, background: '#00ff80', border: 'none', color: '#080d08', fontWeight: 800, cursor: submitting ? 'wait' : 'pointer' }}
                        >
                            {submitting ? 'Publishing...' : 'Publish ML Question'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
