import { LessonContent } from '@/types/lesson';

export const topic3_9: LessonContent = {
  id: 'm3-t9',
  topicNumber: '3.9',
  slug: 'anova',
  moduleId: 'module-3',
  title: 'ANOVA (Analysis of Variance)',
  subtitle: 'Three or more group means, one test: F ratio, post-hoc, effect size',
  estimatedMinutes: 40,
  difficulty: 'Intermediate',
  tags: ['ANOVA','One-Way ANOVA','F-Test','F Ratio','Between-Group Variance','Within-Group Variance','Family-Wise Error Rate','Post-Hoc Tests','Tukey HSD','Eta Squared','Effect Size','SciPy f_oneway','Statsmodels anova_lm','Hypothesis Testing'],
  objectives: [
    'Explain family-wise error inflation from many pairwise t-tests.',
    'State ANOVA hypotheses; partition SST = SSB + SSW with correct df.',
    'Compute MSB, MSW, and F = MSB/MSW; interpret F near 1.',
    'Complete a worked one-way ANOVA by hand and in Python.',
    'Check assumptions; choose Tukey HSD, Welch, or Kruskal-Wallis appropriately.',
    'Report eta-squared effect size; run f_oneway and statsmodels anova_lm.',
  ],
  hook: {
    title: 'Three Coaching Batches, One Question: Did the Teaching Method Actually Matter?',
    story: 'A Pune coaching institute trials three Data Structures methods: recorded lectures (A), live classes (B), live plus coding labs (C). Five students score means 65, 75, 85. Three t-tests at alpha = 0.05 give 1 - 0.95^3 = 14.3% false-alarm risk. ANOVA tests once: F(2,12) = 29.41, p = 0.0000237 — method matters.',
    analogy: 'Three hostel rooms through a wall: quiet within each room but different loudness between rooms means rooms truly differ. Internally chaotic rooms could fake the same average gap. ANOVA formalises this signal-to-noise comparison as F.',
    realWorldImpact: 'ANOVA powers A/B/C app testing, fertiliser crop trials, hospital-ward recovery comparisons, and production-line checks — any categorical factor (3+ levels) shifting a numeric outcome.',
  },
  coreConcept: {
    headline: 'ANOVA Compares Means by Comparing Variances: Signal (Between) Over Noise (Within)',
    explanation: 'ANOVA tests means by comparing variances. H0: mu1 = mu2 = ... = muk; H1: at least one mean differs. SST = SSB (group means vs grand mean) + SSW (individuals vs group mean). F = MSB/MSW; under H0 both estimate one variance, so F is near 1. Significant F needs Tukey HSD to locate pairs, plus eta-squared for importance.',
    keyPillars: [
      { title: '1. One Test, Not Many t-Tests', description: 'k groups imply k(k-1)/2 t-tests; family-wise risk approx 1 - (1-alpha)^m: 14.3% (3 tests), 40.1% (10). One ANOVA holds alpha = 0.05.' },
      { title: '2. Partition the Variation', description: 'SST = SSB + SSW exactly: SSB weights group-mean deviations by group size; SSW sums within-group squared deviations. Same identity behind regression R-squared.' },
      { title: '3. F = Signal / Noise', description: 'F = MSB/MSW, df (k-1, N-k), never negative. F near 1: between-group gaps match ordinary within-group scatter. Large F rejects equal means.' },
      { title: '4. Significance Is Not the Whole Story', description: 'Significant F: Tukey HSD locates pairs (family-wise controlled); eta-squared sizes the effect. Check independence, normality, equal variances first.' },
    ],
  },
  interactiveType: 'anova-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: Sums of Squares, Mean Squares, and the F-Distribution',
    deepDive: '1. Data and hypotheses: three batches, n = 5 each.\n• A [62, 65, 68, 70, 60] mean 65; B [72, 75, 78, 70, 80] mean 75; C [82, 85, 88, 80, 90] mean 85\n• Grand mean: 75\n• H0: muA = muB = muC; H1: at least one mean differs\n\n2. Partition variation: SST = SSB + SSW.\n• SSB = 5(65-75)^2 + 5(75-75)^2 + 5(85-75)^2 = 500 + 0 + 500 = 1000\n• SSW: A deviations -3,0,3,5,-5; B and C similar; each group sums to 68, so SSW = 204\n• SST = 1000 + 204 = 1204\n\n3. Mean squares and F: signal over noise.\n• df: between k-1 = 2; within N-k = 12; total N-1 = 14\n• MSB = 1000/2 = 500; MSW = 204/12 = 17\n• F = 500/17 = 29.41 on (2, 12) df; p = 2.37e-05 < 0.05, reject H0\n\n4. Effect size and post-hoc: how big, which pairs?\n• eta-squared = SSB/SST = 1000/1204 = 0.831 (83% of variation; 0.01/0.06/0.14 = small/medium/large)\n• Tukey HSD = q x sqrt(MSW/n) = 3.77 x sqrt(17/5) = 3.77 x 1.844 = 6.96 marks\n• Gaps 10, 20, 10 all exceed 6.96: every pair differs\n\n5. Assumptions and alternatives: check before trusting F.\n• Independent observations; roughly normal within groups; equal variances (homoscedasticity)\n• Unequal variances: Welch ANOVA; skewed or ordinal data: Kruskal-Wallis\n• Mild non-normality is tolerable, especially with equal group sizes\n\nGroup means → SSB/SSW partition → mean squares → F ratio → p-value → Tukey HSD + eta-squared',
    bulletPoints: [
      'Hypotheses: H0 all k means equal; H1 at least one differs — never automatically all pairs.',
      'Family-wise error: m tests at alpha give P(at least one false positive) = 1 - (1-alpha)^m.',
      'Degrees of freedom: df_between = k-1, df_within = N-k, df_total = N-1.',
      'Assumptions: independence, approximate within-group normality (or large n), equal population variances.',
      'Alternatives: Welch ANOVA for unequal variances; Kruskal-Wallis for skewed or ordinal data.',
      'Post-hoc and effect: Tukey HSD controls family-wise error; eta-squared = SSB/SST in [0, 1].',
    ],
    equations: [
      'SSB = \\sum_{j=1}^{k} n_j (\\bar{x}_j - \\bar{x}_{..})^2, \\quad SSW = \\sum_{j=1}^{k}\\sum_{i=1}^{n_j} (x_{ij} - \\bar{x}_j)^2, \\quad SST = SSB + SSW',
      'MSB = \\frac{SSB}{k-1}, \\quad MSW = \\frac{SSW}{N-k}, \\quad F = \\frac{MSB}{MSW} \\sim F_{k-1,\\,N-k} \\text{ under } H_0',
      '\\eta^2 = \\frac{SSB}{SST} \\quad \\text{(proportion of total variation explained by group)}',
      'P(\\text{at least one false positive}) = 1 - (1-\\alpha)^m, \\quad m = \\frac{k(k-1)}{2}',
      '\\text{Tukey HSD} = q_{\\alpha,k,N-k} \\sqrt{\\frac{MSW}{n}} \\quad \\text{(equal group sizes)}',
    ],
  },
  codeExamples: [
    {
      title: 'SciPy f_oneway: The Omnibus Test in One Line',
      description: 'f_oneway on the three batches, plus eta-squared from sums of squares.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

batch_a = np.array([62, 65, 68, 70, 60])  # recorded lectures
batch_b = np.array([72, 75, 78, 70, 80])  # live classes
batch_c = np.array([82, 85, 88, 80, 90])  # live + coding labs

f_stat, p_value = stats.f_oneway(batch_a, batch_b, batch_c)
print(f"Group means: {batch_a.mean():.1f}, {batch_b.mean():.1f}, {batch_c.mean():.1f}")
print(f"F statistic: {f_stat:.2f}")
print(f"p-value:     {p_value:.3e}")

# Eta-squared: SSB / SST
all_data = np.concatenate([batch_a, batch_b, batch_c])
grand_mean = all_data.mean()
ssb = sum(len(g) * (g.mean() - grand_mean) ** 2 for g in [batch_a, batch_b, batch_c])
sst = ((all_data - grand_mean) ** 2).sum()
print(f"SSB = {ssb:.0f}, SST = {sst:.0f}, eta-squared = {ssb / sst:.3f}")`,
      lineExplanations: [
        { line: 4, text: 'Batch A marks; mean is 65.' },
        { line: 8, text: 'f_oneway runs the omnibus one-way ANOVA and returns F and its p-value.' },
        { line: 14, text: 'Concatenate all 15 marks to get the grand mean (75).' },
        { line: 16, text: 'SSB: group size times squared deviation of each group mean from the grand mean.' },
        { line: 17, text: 'SST: total squared deviation of every mark from the grand mean.' },
        { line: 18, text: 'Eta-squared is the share of total variation explained by batch.' },
      ],
      output: `Group means: 65.0, 75.0, 85.0
F statistic: 29.41
p-value:     2.366e-05
SSB = 1000, SST = 1204, eta-squared = 0.831`,
    },
    {
      title: 'Statsmodels OLS + anova_lm: The Full ANOVA Table',
      description: 'ANOVA as a linear model: statsmodels OLS plus anova_lm table.',
      language: 'python',
      code: `import pandas as pd
import statsmodels.api as sm
from statsmodels.formula.api import ols

df = pd.DataFrame({
    "marks": [62, 65, 68, 70, 60, 72, 75, 78, 70, 80, 82, 85, 88, 80, 90],
    "method": ["A"] * 5 + ["B"] * 5 + ["C"] * 5,
})

model = ols("marks ~ C(method)", data=df).fit()
table = sm.stats.anova_lm(model, typ=2)
print(table.round(4))`,
      lineExplanations: [
        { line: 5, text: 'Long-format data: one row per student, method as a categorical column.' },
        { line: 10, text: 'OLS with C(method) dummy-codes the three batches; this is exactly one-way ANOVA.' },
        { line: 11, text: 'anova_lm builds the ANOVA table (Type II sums of squares).' },
      ],
      output: `            sum_sq    df         F    PR(>F)
C(method)   1000.0   2.0  29.4118  0.000024
Residual     204.0  12.0       NaN       NaN`,
    },
    {
      title: 'Tukey HSD: Which Batches Actually Differ?',
      description: 'Tukey HSD pairwise comparisons with family-wise error control.',
      language: 'python',
      code: `import pandas as pd
from statsmodels.stats.multicomp import pairwise_tukeyhsd

marks = [62, 65, 68, 70, 60, 72, 75, 78, 70, 80, 82, 85, 88, 80, 90]
method = ["A"] * 5 + ["B"] * 5 + ["C"] * 5

tukey = pairwise_tukeyhsd(endog=marks, groups=method, alpha=0.05)
print(tukey.summary())`,
      lineExplanations: [
        { line: 4, text: 'All 15 marks in one list, aligned with the group labels below.' },
        { line: 7, text: 'pairwise_tukeyhsd compares every pair using the studentized range distribution.' },
        { line: 8, text: 'Summary shows mean differences, adjusted confidence intervals, and reject flags.' },
      ],
      output: `Multiple Comparison of Means - Tukey HSD, FWER=0.05
===================================================
group1 group2 meandiff p-adj   lower   upper  reject
---------------------------------------------------
     A      B     10.0 0.0062   3.043  16.957   True
     A      C     20.0 0.0000  13.043  26.957   True
     B      C     10.0 0.0062   3.043  16.957   True
---------------------------------------------------`,
    },
  ],
  commonMistakes: [
    { mistake: 'Running separate t-tests for every pair of groups at alpha = 0.05.', why: 'Each test\'s 5% false-positive risk accumulates across tests.', correction: 'Omnibus ANOVA first: family-wise risk 14.3% (3 tests), 40.1% (10 tests).' },
    { mistake: 'Concluding that all group means differ from each other when ANOVA is significant.', why: 'H1 says at least one differs; two groups may be identical.', correction: 'Run Tukey HSD post-hoc to identify which pairs differ.' },
    { mistake: 'Reading a non-significant ANOVA as proof that all means are exactly equal.', why: 'Non-significance may mean low power: small n, large within-group variance.', correction: 'Report insufficient evidence; weigh sample size, effect size, confidence intervals.' },
    { mistake: 'Thinking ANOVA tests variances because of its name.', why: 'The name describes the method (partitioning variance), not the hypothesis.', correction: 'ANOVA tests group means; variance equality is an assumption (Levene test).' },
    { mistake: 'Ignoring the equal-variance and normality assumptions entirely.', why: 'Unequal variances with unequal group sizes distort F error rates.', correction: 'Inspect spreads and residuals; use Welch ANOVA or Kruskal-Wallis when assumptions fail.' },
    { mistake: 'Reporting only the p-value with no effect size.', why: 'Huge samples make trivial gaps (0.2 marks) reach p < 0.001.', correction: 'Pair F and p with eta-squared, group means, and raw differences.' },
    { mistake: 'Using ANOVA when the predictor is continuous, e.g. marks vs hours studied.', why: 'ANOVA needs a categorical factor; binning continuous data wastes information.', correction: 'Continuous predictor: correlation/regression (Module 5). Categorical factor: ANOVA.' },
    { mistake: 'Treating repeated measurements on the same students as independent groups.', why: 'Same person in multiple groups violates independence, understating error.', correction: 'Use repeated-measures ANOVA or paired/mixed models for linked observations.' },
  ],
  thinkingStrategies: [
    { question: 'Before computing anything, can you predict whether F will be large or near 1?', context: 'Group means 65/75/85; within-group SD approx 4.1 (sqrt(17)).', reasoning: '10-mark gaps dwarf roughly 4-mark within-group scatter, so MSB far exceeds MSW.', ruleOfThumb: 'Compare spread of group means with spread inside groups: that ratio is F\'s intuition.' },
    { question: 'Your ANOVA is significant. What is the very next question, and which tool answers it?', context: 'Four app variants tested; ANOVA p = 0.003.', reasoning: 'Significance says some variant differs; decisions need which beats which, error-controlled.', ruleOfThumb: 'Omnibus first, Tukey second: ANOVA opens the door, post-hoc walks through.' },
    { question: 'A result shows p = 0.0001 but eta-squared = 0.002. Should the institute change its teaching method?', context: 'Study of 200,000 students; p = 0.0001, eta-squared = 0.002.', reasoning: 'Huge n makes negligible gaps significant; eta-squared 0.2% explained is practically irrelevant.', ruleOfThumb: 'Importance from effect size and raw differences; evidence strength from p.' },
  ],
  quiz: [
    { id: 'q1', question: 'Why not simply run pairwise t-tests between all groups instead of ANOVA?', options: ['t-tests cannot handle numeric outcomes.', 'Each extra test inflates the family-wise false-positive rate beyond alpha.', 't-tests require equal group sizes.', 'ANOVA is always more powerful for two groups.'], correctIndex: 1, explanation: 'm tests at alpha = 0.05: P(at least one false positive) = 1 - 0.95^m (14.3% for 3). ANOVA controls this.' },
    { id: 'q2', question: 'What are the hypotheses of one-way ANOVA with k groups?', options: ['H0: all variances equal; H1: variances differ.', 'H0: all group means equal; H1: all group means differ from each other.', 'H0: all group means equal; H1: at least one group mean differs.', 'H0: at least one mean differs; H1: all means equal.'], correctIndex: 2, explanation: 'H1: at least one mean differs — not every pair.' },
    { id: 'q3', question: 'Groups of n = 5 have means 65, 75, 85 (grand mean 75). What is SSB?', options: ['200', '500', '1000', '1204'], correctIndex: 2, explanation: 'SSB = 5(65-75)^2 + 5(75-75)^2 + 5(85-75)^2 = 1000.' },
    { id: 'q4', question: 'For k = 4 groups and N = 40 total observations, what are df_between and df_within?', options: ['4 and 36', '3 and 36', '3 and 37', '4 and 40'], correctIndex: 1, explanation: 'df_between = k-1 = 3; df_within = N-k = 36; they sum to N-1 = 39.' },
    { id: 'q5', question: 'If SSB = 1000 (df 2) and SSW = 204 (df 12), what is F?', options: ['4.90', '29.41', '83.33', '0.20'], correctIndex: 1, explanation: 'MSB = 500, MSW = 17, F = 500/17 = 29.41.' },
    { id: 'q6', question: 'Under H0 (all means truly equal), the F statistic is expected to be approximately:', options: ['0', 'Exactly 0.05', 'Near 1', 'Very large'], correctIndex: 2, explanation: 'Under H0, MSB and MSW estimate the same population variance, so F is near 1.' },
    { id: 'q7', question: 'SSB = 1000 and SST = 1204. Eta-squared is approximately:', options: ['0.17', '0.50', '0.83', '1.20'], correctIndex: 2, explanation: 'Eta-squared = SSB/SST = 1000/1204 = 0.831, a very large effect.' },
    { id: 'q8', question: 'A significant ANOVA (p = 0.002) with 4 groups tells you:', options: ['Every pair of groups differs significantly.', 'At least one group mean differs; post-hoc tests are needed to find which.', 'The group with the highest mean is best.', 'Variances are unequal.'], correctIndex: 1, explanation: 'Omnibus F does not localise differences; Tukey HSD does, with family-wise error control.' },
    { id: 'q9', question: 'Which is NOT an assumption of one-way ANOVA?', options: ['Independent observations', 'Approximately normal data within each group', 'Equal population variances across groups', 'Equal group sample sizes'], correctIndex: 3, explanation: 'Equal group sizes help robustness but are not required; independence, normality, homoscedasticity are.' },
    { id: 'q10', question: 'Which Python call runs a one-way ANOVA on three arrays a, b, c?', options: ['stats.ttest_ind(a, b, c)', 'stats.f_oneway(a, b, c)', 'np.anova(a, b, c)', 'stats.chi2_contingency([a, b, c])'], correctIndex: 1, explanation: 'scipy.stats.f_oneway(a, b, c) returns the F statistic and p-value.' },
  ],
  summary: {
    takeaways: [
      'Pairwise t-tests inflate family-wise error 1 - (1-alpha)^m; ANOVA tests once.',
      'H0: all means equal; H1: at least one differs.',
      'SST = SSB (between) + SSW (within), exactly.',
      'F = MSB/MSW, df (k-1, N-k); F near 1 supports H0.',
      'Worked: SSB 1000, SSW 204, F(2,12) = 29.41, p = 2.37e-05, eta-squared 0.831.',
      'Assumptions: independence, normality, equal variances; fallbacks Welch and Kruskal-Wallis.',
      'Significant F: Tukey HSD locates which groups differ.',
      'Report eta-squared and group means with p; significance is not importance.',
    ],
    nextUpText: '3.10 Confidence Intervals & P-values — from testing whether means differ to estimating how precisely we know a mean, and what a p-value really means.',
  },
  prevTopic: { slug: 'hypothesis-testing', title: '3.8 Hypothesis Testing (t-tests, z-tests)' },
  nextTopic: { slug: 'confidence-intervals-and-p-values', title: '3.10 Confidence Intervals & P-values' },
};
