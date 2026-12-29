import { LessonContent } from '@/types/lesson';

export const topic3_8: LessonContent = {
  id: 'm3-t8',
  topicNumber: '3.8',
  slug: 'hypothesis-testing',
  moduleId: 'module-3',
  title: 'Hypothesis Testing (t-tests, z-tests)',
  subtitle: 'Real difference or sampling noise? Hypotheses, p-values, errors, power, z vs t',
  estimatedMinutes: 50,
  difficulty: 'Intermediate',
  tags: [
    'Hypothesis Testing',
    'Null Hypothesis',
    'Alternative Hypothesis',
    'p-Value',
    'Significance Level Alpha',
    'Type I Error',
    'Type II Error',
    'Statistical Power',
    'z-Test',
    't-Test',
    'One-Sample t-Test',
    'Two-Sample t-Test',
    'Paired t-Test',
    'Degrees of Freedom',
    'Effect Size',
    'scipy.stats',
  ],
  objectives: [
    'Frame H0/H1 before data; choose one- vs two-tailed in advance.',
    'Define alpha and the p-value correctly; p is not P(H0 true).',
    'Distinguish Type I/II errors and power; explain alpha/n/effect trade-offs.',
    'Choose z-test (sigma known) vs t-test (sigma estimated, degrees of freedom).',
    'Run one-sample, two-sample Welch, and paired t-tests; state their assumptions.',
    'Report Cohen\'s d effect size alongside significance; significance is not importance.',
  ],
  hook: {
    title: 'Did the New Revision App Actually Raise Marks - or Was It Just a Lucky Batch?',
    story: '36 students pilot a revision app: mean 74 vs 70, sd 12. Vendor declares \'marks up 4!\' But means of 36 bounce with SE = 12/sqrt(36) = 2, so 74 is 2 SEs above 70. Under H0 (mean = 70), p = 0.053 > alpha 0.05: fail to reject, promising not convincing; collect more data.',
    analogy: 'Courtroom: H0 presumes innocence (no effect). p-value: how surprising evidence is if innocent. Alpha: proof standard set beforehand. \'Fail to reject\' means \'not guilty\', never proven innocent. Type I convicts innocent; Type II acquits guilty.',
    realWorldImpact: 'Testing drives A/B tests, clinical trials, factory quality, and coaching claims. Done well, it stops shipping noise; done badly (p-hacking, peeking), it manufactures false discoveries.',
  },
  coreConcept: {
    headline: 'Assume No Effect, Then Ask How Surprising the Data Would Be Under That Assumption',
    explanation: 'State H0 (no effect, mean = 70) and H1 (mean != 70 two-tailed, or > 70 one-tailed). Choose alpha (usually 0.05) before data. p-value = P(result at least this extreme | H0 true). p <= alpha: reject H0, else fail to reject. Sigma known: z/Normal. Sigma estimated: t, df = n-1, heavier tails. Report effect size.',
    keyPillars: [
      {
        title: '1. H0 Is the Default; the Burden of Proof Is on H1',
        description: 'H0: nothing going on (mean = 70, difference = 0). H1: effect exists, either direction (two-tailed) or specified (one-tailed). You never prove H0.',
      },
      {
        title: '2. The p-Value Is About the Data Given H0, Not About H0 Given the Data',
        description: 'p = P(result at least this extreme | H0 true). Not P(H0 true), not effect size or importance. Small p: data surprising under H0.',
      },
      {
        title: '3. Alpha, Beta and Power: Two Ways to Be Wrong',
        description: 'Alpha = P(Type I) false-alarm rate, chosen in advance. Beta = P(Type II) miss rate. Power = 1 - beta. Lower alpha raises beta unless n grows.',
      },
      {
        title: '4. z When Sigma Is Known, t When It Is Estimated',
        description: 'z = (x-bar - mu0)/(sigma/sqrt(n)), critical 1.96 (two-tailed 0.05). t replaces sigma with s: t distribution, df, wider tails (critical 2.262 at df = 9).',
      },
    ],
  },
  interactiveType: 'hypothesis-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: Test Statistics, p-Values, Errors, Power, and the Three t-Tests',
    deepDive: '1. Setup: hypotheses, tails, alpha — all before data.\n• H0: mu = mu0. Two-tailed H1: mu != mu0 (default); one-tailed: mu > mu0 or mu < mu0\n• One-tailed concentrates all alpha in one tail; switching tails after data doubles the false-alarm rate\n• Alpha is the threshold: reject H0 iff p <= alpha, where p = P(|T| >= |t_obs| | H0 true)\n\n2. z-test (sigma known): filling-machine example.\n• z = (x-bar - mu0)/(sigma/sqrt(n)), standard Normal under H0 by the CLT (Topic 3.7)\n• Claim mu0 = 500 ml, sigma = 40, n = 64, x-bar = 512: SE = 40/8 = 5, z = 12/5 = 2.4\n• Two-tailed p = 2 x P(Z > 2.4) = 2 x 0.0082 = 0.0164 <= 0.05: reject H0\n• Critical values +/-1.96 at alpha = 0.05; |2.4| > 1.96 says the same\n\n3. t-test (sigma estimated): revision-app example.\n• t = (x-bar - mu0)/(s/sqrt(n)) follows t with df = n - 1: heavier tails than Normal\n• Critical values: 2.262 (df 9), 2.064 (df 24), 2.030 (df 35), approaching 1.96 as df grows\n• App: n = 36, x-bar = 74, mu0 = 70, s = 12: SE = 2, t = 2.0, df = 35, p = 0.0533 — fail to reject\n• 95% CI 74 +/- 2.030 x 2 = (69.94, 78.06) includes 70; report exact p and effect size\n\n4. Three t-tests: match the test to the design.\n• One-sample (ttest_1samp): one group vs a claimed mu0\n• Two-sample (ttest_ind, equal_var=False = Welch, safer default): separate groups, unequal variances allowed\n• Paired (ttest_rel): same subjects twice; test gains d_i, t = d-bar/(s_d/sqrt(n)), df = n - 1\n• Pairing removes between-subject variability, usually far more powerful; wrong pairing is a design error\n\n5. Errors, power, assumptions, effect size.\n• Type I false alarm: probability alpha. Type II miss: beta. Power = 1 - beta\n• Power rises with n, effect size, alpha; falls with variability. Non-significant small study = weak evidence\n• Assumptions: independence, interval outcome, approx Normal or large n (CLT, roughly n >= 30/group); plot for outliers\n• Cohen\'s d = mean difference/pooled SD (0.2/0.5/0.8 = small/medium/large conventions); n = 100,000 makes 0.1 marks p < 0.001\n\nState H0/H1 + alpha → collect sample → statistic in standard errors → p-value → reject / fail to reject → effect size + CI',
    bulletPoints: [
      'H0 no effect; H1 effect exists. Two-tailed is default; one-tailed must be justified, fixed before data.',
      'p = P(statistic at least as extreme | H0 true). Not P(H0 true), not P(effect real).',
      'Alpha (usually 0.05), chosen in advance, = P(Type I error). Beta = P(Type II); power = 1 - beta.',
      'Say reject H0 or fail to reject H0; never accept or prove H0, especially small samples.',
      'z-test: sigma known, z = (x-bar - mu0)/(sigma/sqrt(n)), Normal reference, critical 1.96 (two-tailed 0.05).',
      't-test: sigma estimated by s, t = (x-bar - mu0)/(s/sqrt(n)), df = n - 1, heavier tails.',
      'ttest_1samp one group; ttest_ind Welch two groups; ttest_rel paired differences. Match the design.',
      'Assumptions: independence, approx Normal or large n (CLT); outliers distort s. Plot first.',
      'Report Cohen\'s d and a confidence interval with p; huge samples make trivial effects significant.',
    ],
    equations: [
      'H_0: \\mu = \\mu_0, \\quad H_1: \\mu \\ne \\mu_0 \\ (\\text{two-tailed}) \\quad \\text{or} \\quad H_1: \\mu > \\mu_0 \\ (\\text{one-tailed})',
      'z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} \\sim N(0, 1) \\ \\text{under } H_0 \\quad (\\sigma \\text{ known})',
      't = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\sim t_{\\,n-1} \\ \\text{under } H_0 \\quad (\\sigma \\text{ estimated by } s)',
      'p = P\\left(|T| \\ge |t_{\\text{obs}}| \\mid H_0 \\text{ true}\\right), \\quad \\text{reject } H_0 \\iff p \\le \\alpha',
      '\\alpha = P(\\text{Type I error}), \\quad \\beta = P(\\text{Type II error}), \\quad \\text{Power} = 1 - \\beta',
      't_{\\text{paired}} = \\frac{\\bar{d}}{s_d / \\sqrt{n}}, \\quad df = n - 1, \\quad d_i = \\text{after}_i - \\text{before}_i',
      'd = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_{\\text{pooled}}} \\quad (\\text{Cohen\'s } d \\text{ effect size})',
    ],
  },
  codeExamples: [
    {
      title: 'z-Test by Hand with scipy.stats.norm (Sigma Known)',
      description: 'Filling machine: mu0 = 500, sigma = 40 known, n = 64, x-bar = 512. z, p, decision.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

mu0, sigma, n, x_bar = 500, 40, 64, 512
alpha = 0.05

se = sigma / np.sqrt(n)          # standard error of the mean
z = (x_bar - mu0) / se           # test statistic
p_value = 2 * stats.norm.sf(abs(z))   # two-tailed p-value
z_crit = stats.norm.ppf(1 - alpha / 2)

print(f"Standard error = {se:.2f} ml")
print(f"z statistic    = {z:.2f}")
print(f"Two-tailed p   = {p_value:.4f}")
print(f"Critical value = +/-{z_crit:.2f}")
print("Decision:", "Reject H0" if p_value <= alpha else "Fail to reject H0")`,
      lineExplanations: [
        { line: 4, text: 'Claimed mean mu0 = 500, known sigma = 40, sample size n = 64, observed mean 512.' },
        { line: 7, text: 'Standard error sigma/sqrt(n) = 40/8 = 5 ml: how much sample means bounce under H0.' },
        { line: 8, text: 'z = (512 - 500)/5 = 2.40 standard errors above the claim.' },
        { line: 9, text: 'Two-tailed p = 2 * P(Z > 2.4) = 0.0164, using sf for the upper tail.' },
        { line: 10, text: 'Critical value ppf(0.975) = 1.96: |z| beyond this rejects H0 at alpha = 0.05.' },
        { line: 16, text: 'p = 0.0164 <= 0.05, so reject H0: the machine is not averaging 500 ml.' },
      ],
      output: `Standard error = 5.00 ml
z statistic    = 2.40
Two-tailed p   = 0.0164
Critical value = +/-1.96
Decision: Reject H0`,
    },
    {
      title: 'One-Sample and Two-Sample (Welch) t-Tests with scipy',
      description: 'App users vs claimed 70 (one-sample), then vs non-users (Welch); sigma unknown, use t.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

app = np.array([72, 68, 75, 70, 74, 69, 71, 73, 76, 67])
no_app = np.array([65, 62, 70, 68, 64, 66, 69, 63, 67, 60])
print(f"App mean = {app.mean():.1f}, SD = {app.std(ddof=1):.2f}")
print(f"No-app mean = {no_app.mean():.1f}, SD = {no_app.std(ddof=1):.2f}")

# One-sample: is the app group's mean different from 70?
r1 = stats.ttest_1samp(app, popmean=70)
print(f"One-sample t = {r1.statistic:.3f}, df = {r1.df:.0f}, p = {r1.pvalue:.4f}")

# Two-sample Welch: app vs no-app, no equal-variance assumption
r2 = stats.ttest_ind(app, no_app, equal_var=False)
print(f"Welch t = {r2.statistic:.3f}, df = {r2.df:.2f}, p = {r2.pvalue:.6f}")

# Cohen's d effect size using the pooled SD
sp = np.sqrt(((len(app) - 1) * app.var(ddof=1) + (len(no_app) - 1) * no_app.var(ddof=1))
             / (len(app) + len(no_app) - 2))
print(f"Cohen's d = {(app.mean() - no_app.mean()) / sp:.2f}")`,
      lineExplanations: [
        { line: 4, text: 'Scores of 10 app users; mean 71.5, sample SD 3.03 (ddof=1, the unbiased estimate s).' },
        { line: 5, text: 'Scores of 10 independent non-users; mean 65.4, SD 3.20.' },
        { line: 10, text: 'ttest_1samp tests H0: mu = 70. t = (71.5 - 70)/(3.03/sqrt(10)) = 1.567, df = 9.' },
        { line: 11, text: 'p = 0.1516 > 0.05: fail to reject H0 for this small sample - weak evidence either way.' },
        { line: 14, text: 'ttest_ind with equal_var=False is Welch\'s test; df is adjusted to 17.94 instead of assuming equal variances.' },
        { line: 15, text: 'Welch t = 4.376, p = 0.000367: the two groups differ far beyond sampling noise.' },
        { line: 18, text: 'Pooled SD combines both groups\' variances for the effect size.' },
        { line: 20, text: 'Cohen\'s d = 6.1/3.12 = 1.96, a very large effect in these toy data - report it next to the p-value.' },
      ],
      output: `App mean = 71.5, SD = 3.03
No-app mean = 65.4, SD = 3.20
One-sample t = 1.567, df = 9, p = 0.1516
Welch t = 4.376, df = 17.94, p = 0.000367
Cohen's d = 1.96`,
    },
    {
      title: 'Paired t-Test: Before vs After for the Same Students',
      description: 'Before/after workshop, same 8 students; paired test on gains removes between-student differences.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

before = np.array([80, 75, 90, 85, 70, 88, 76, 82])
after = np.array([85, 78, 92, 88, 74, 90, 80, 86])
gains = after - before
print("Gains:", gains)
print(f"Mean gain = {gains.mean():.3f}, SD of gains = {gains.std(ddof=1):.3f}")

result = stats.ttest_rel(after, before)
print(f"Paired t = {result.statistic:.2f}, df = {result.df:.0f}, p = {result.pvalue:.6f}")
print(f"Effect size dz = {gains.mean() / gains.std(ddof=1):.2f}")`,
      lineExplanations: [
        { line: 4, text: 'Before-workshop scores of 8 students; note the wide spread (70 to 90) between students.' },
        { line: 6, text: 'Within-student gains: [5 3 2 3 4 2 4 4] - every student improved, by 2 to 5 marks.' },
        { line: 8, text: 'Mean gain 3.375 with SD of gains only 1.061: pairing removes the large between-student spread.' },
        { line: 10, text: 'ttest_rel is a one-sample t-test on the gains vs 0: t = 3.375/(1.061/sqrt(8)) = 9.00, df = 7.' },
        { line: 11, text: 'p = 0.000043: gains this consistent would be extremely surprising if the workshop did nothing.' },
        { line: 12, text: 'Paired effect size dz = mean gain / SD of gains = 3.18, very large in this toy example.' },
      ],
      output: `Gains: [5 3 2 3 4 2 4 4]
Mean gain = 3.375, SD of gains = 1.061
Paired t = 9.00, df = 7, p = 0.000043
Effect size dz = 3.18`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Reading the p-value as "the probability that H0 is true" (e.g. p = 0.03 means 3% chance the app does nothing).',
      why: 'It is the interpretation everyone wants, but the calculation conditions the other way.',
      correction: 'p = P(data this extreme | H0 true). P(H0 | data) needs priors (Bayes). Small p: surprising under H0.',
    },
    {
      mistake: 'Saying "we accept H0 / prove there is no effect" when p > alpha.',
      why: 'Binary thinking: reject or accept.',
      correction: 'Fail to reject only; low-power studies reject little. Absence of evidence is not evidence of absence; report the CI.',
    },
    {
      mistake: 'Choosing a one-tailed test after seeing that the sample mean went up, to halve the p-value.',
      why: 'One-tailed p-values are smaller in the observed direction; tempting when p = 0.053.',
      correction: 'Tails fixed pre-data, with genuine directional reason; switching doubles Type I rate. Default two-tailed.',
    },
    {
      mistake: 'Using a z-test with the sample SD plugged in as if sigma were known, especially for small n.',
      why: 'The formulas look identical apart from s vs sigma.',
      correction: 't accounts for estimation uncertainty: df = 9 critical 2.262, not 1.96. z-with-s understates p.',
      wrongCode: 'z = (x_bar - mu0) / (s / np.sqrt(n))  # then compare with 1.96: wrong for small n',
      correctCode: 'result = stats.ttest_1samp(sample, popmean=mu0)  # t distribution, df = n - 1',
    },
    {
      mistake: 'Running an independent two-sample t-test on before/after measurements of the same students.',
      why: 'Both are two groups of numbers, so ttest_ind looks applicable.',
      correction: 'Use ttest_rel on differences; the independent test wastes pairing, violates independence, loses power.',
      wrongCode: 'stats.ttest_ind(after, before)  # same students twice: not independent',
      correctCode: 'stats.ttest_rel(after, before)  # paired: tests mean gain vs 0',
    },
    {
      mistake: 'Treating statistical significance as practical importance: "p < 0.001, so the effect must be big."',
      why: 'Small p-values feel like strong, important effects.',
      correction: 'p mixes effect size with n: n = 100,000, 0.1 marks, p < 0.001, meaningless. Report d + CI.',
    },
    {
      mistake: 'Running many tests and reporting only the significant ones (p-hacking / multiple comparisons).',
      why: 'At alpha = 0.05 per noise test, 20 outcomes expect about 1 false discovery.',
      correction: 'Pre-specify the primary outcome, report all tests, Bonferroni alpha/tests. Lone p = 0.04 among 20: weak.',
    },
    {
      mistake: 'Ignoring assumptions: feeding heavily skewed, outlier-ridden small samples into a t-test and trusting the p-value.',
      why: 'scipy returns a number for any input.',
      correction: 'Plot first; strong skew/outliers in small n: transform or use non-parametric; verify independence.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Before running any test, what three things must be fixed in advance?',
      context: 'Designing an A/B test or analysing a pilot study.',
      reasoning: 'Fix H0/H1 + tails, alpha, primary outcome, ideally n/stopping rule; post-peeking choices destroy alpha\'s meaning.',
      ruleOfThumb: 'Hypotheses, tails and alpha before data; anything chosen after peeking is exploration, not confirmation.',
    },
    {
      question: 'A result gives p = 0.053 at alpha = 0.05. What is the honest report?',
      context: 'App pilot: t = 2.0, df = 35, gain 4 marks, 95% CI (69.94, 78.06).',
      reasoning: 'Fail to reject; report exact p, effect, CI (roughly 0 to 8 marks). Remedy: more data, not goalposts.',
      ruleOfThumb: 'Borderline p means collect more data, not move the goalposts.',
    },
    {
      question: 'How do you choose between one-sample, two-sample and paired t-tests from the study design alone?',
      context: 'Given a dataset description in an exam or project review.',
      reasoning: 'One group vs constant: one-sample. Different subjects: two-sample Welch. Same subjects twice: paired differences.',
      ruleOfThumb: 'Same people twice = paired; different people = independent; one group vs a number = one-sample.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'What is the correct definition of a p-value?',
      options: [
        'The probability that the null hypothesis is true.',
        'The probability, assuming H0 is true, of a test statistic at least as extreme as the one observed.',
        'The probability that the alternative hypothesis is true.',
        'The probability that the result was caused by the treatment.',
      ],
      correctIndex: 1,
      explanation: 'p conditions on H0 being true: how surprising the data are under that assumption. Not P(H0 true).',
    },
    {
      id: 'q2',
      question: 'A test uses alpha = 0.05. If H0 is actually true, the probability of a Type I error is:',
      options: [
        '0.95',
        'It depends on the sample size.',
        '0.05',
        '0, because H0 is true.',
      ],
      correctIndex: 2,
      explanation: 'Alpha = P(reject H0 | H0 true), set in advance. Sample size affects power, not alpha.',
    },
    {
      id: 'q3',
      question: 'A study fails to reject H0 with p = 0.20. The correct conclusion is:',
      options: [
        'H0 is proven true; there is no effect.',
        'H1 is proven false.',
        'Alpha should be increased to 0.25 so the result becomes significant.',
        'The evidence is not strong enough to reject H0 at the chosen alpha; an effect may still exist.',
      ],
      correctIndex: 3,
      explanation: 'Fail to reject is not accept; low power misses real effects. Changing alpha afterwards is invalid.',
    },
    {
      id: 'q4',
      question: 'Statistical power is defined as:',
      options: [
        '1 - alpha',
        'The p-value threshold.',
        '1 - beta: the probability of rejecting H0 when a real effect of a specified size exists.',
        'The size of the effect divided by alpha.',
      ],
      correctIndex: 2,
      explanation: 'Beta = P(Type II miss); power = 1 - beta, rising with n and effect, falling with variability.',
    },
    {
      id: 'q5',
      question: 'Sample: n = 36, x-bar = 74, s = 12, testing H0: mu = 70. The t statistic is:',
      options: [
        't = 2.00',
        't = 0.33',
        't = 4.00',
        't = 12.00',
      ],
      correctIndex: 0,
      explanation: 'SE = s/sqrt(n) = 12/6 = 2; t = (74 - 70)/2 = 2.00, df = 35, p = 0.0533.',
    },
    {
      id: 'q6',
      question: 'Why does the t distribution have heavier tails than the standard Normal?',
      options: [
        'Because t-tests are used on skewed data.',
        'Because the t distribution has a larger mean.',
        'It does not; they are identical.',
        'Because sigma is estimated by the sample s, adding extra uncertainty, especially for small n.',
      ],
      correctIndex: 3,
      explanation: 'Estimating sigma makes the denominator random: heavier tails, df = n - 1; t approaches Normal as df grows.',
    },
    {
      id: 'q7',
      question: 'Known sigma = 40, n = 64, x-bar = 512, H0: mu = 500. The z statistic and two-tailed decision at alpha = 0.05 are:',
      options: [
        'z = 0.30, fail to reject H0.',
        'z = 2.40, reject H0 (p = 0.0164).',
        'z = 2.40, fail to reject H0 because z must exceed 3.',
        'z = 12.00, reject H0.',
      ],
      correctIndex: 1,
      explanation: 'SE = 40/8 = 5, z = 12/5 = 2.40, p = 0.0164 <= 0.05 and |z| > 1.96: reject H0.',
    },
    {
      id: 'q8',
      question: 'The same 10 students are tested before and after a workshop. The correct test and its degrees of freedom are:',
      options: [
        'Two-sample independent t-test, df = 18.',
        'One-sample z-test, df = 10.',
        'Paired t-test on the 10 gains, df = 9.',
        'Paired t-test, df = 18.',
      ],
      correctIndex: 2,
      explanation: 'Same subjects twice: paired gains via ttest_rel, df = n - 1 = 9, not 20 independent observations.',
    },
    {
      id: 'q9',
      question: 'A huge study (n = 100,000) finds a mean difference of 0.1 marks with p < 0.001. The best interpretation is:',
      options: [
        'The difference is statistically significant but may be practically trivial; check the effect size.',
        'The effect is large and important because p is tiny.',
        'H0 has been proven false with 99.9% probability.',
        'The result must be a Type I error.',
      ],
      correctIndex: 0,
      explanation: 'Huge n shrinks SE, so trivial differences become significant. Report d + CI; p is not P(H0 false).',
    },
    {
      id: 'q10',
      question: 'Which change increases the power of a test, all else equal?',
      options: [
        'Decreasing the sample size.',
        'Decreasing alpha from 0.05 to 0.01.',
        'Increasing the sample size.',
        'Switching to a two-tailed test after seeing the data.',
      ],
      correctIndex: 2,
      explanation: 'Larger n shrinks SE, easing detection. Smaller alpha lowers power; post-hoc tail switching invalidates alpha.',
    },
  ],
  summary: {
    takeaways: [
      'H0, H1 (two-tailed by default), and alpha: all fixed before data.',
      'p = P(extreme data | H0 true), never P(H0 true).',
      'p <= alpha: reject H0. Otherwise fail to reject, never accept.',
      'Alpha: Type I rate. Beta: Type II. Power = 1-beta.',
      'Sigma known: z, critical 1.96. Sigma estimated: t, df = n - 1.',
      'z=2.40 (p=0.0164) rejects; t=2.00, df=35 (p=0.0533) fails; report exact p.',
      'Match design: ttest_1samp, Welch ttest_ind, paired ttest_rel.',
      'Check assumptions; report Cohen\'s d with p. Significance is not importance.',
    ],
    nextUpText:
      '3.9 ANOVA (Analysis of Variance) — Extending the two-group comparison to three or more groups at once, partitioning variance into between-group and within-group components instead of running many pairwise t-tests.',
  },
  prevTopic: {
    slug: 'probability-distributions',
    title: '3.7 Probability Distributions',
  },
  nextTopic: {
    slug: 'anova',
    title: '3.9 ANOVA (Analysis of Variance)',
  },
};
