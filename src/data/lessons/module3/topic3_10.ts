import { LessonContent } from '@/types/lesson';

export const topic3_10: LessonContent = {
  id: 'm3-t10',
  topicNumber: '3.10',
  slug: 'confidence-intervals-and-p-values',
  moduleId: 'module-3',
  title: 'Confidence Intervals & P-values',
  subtitle: 'Estimating with honest uncertainty: standard error, t/z intervals, duality, bootstrap',
  estimatedMinutes: 35,
  difficulty: 'Intermediate',
  tags: ['Confidence Interval','P-value','Standard Error','Sampling Distribution','Margin of Error','t Distribution','z Interval','Frequentist Interpretation','Proportion Interval','Bootstrap','Statistical Significance','SciPy stats.t.interval','Estimation','Uncertainty'],
  objectives: [
    'Define sampling distribution and standard error SE = s/sqrt(n).',
    'Construct CIs: estimate +/- critical value x SE; choose z vs t.',
    'Interpret 95% confidence correctly: procedure property, not parameter probability.',
    'Predict width effects of n, s, confidence level; use CI-test duality.',
    'Define the p-value precisely; reject common misconceptions about it.',
    'Build proportion (Wald) and bootstrap intervals; compute with scipy.stats.',
  ],
  hook: {
    title: 'The Placement Cell Claims "Average Package 7.2 LPA" — Plus or Minus What?',
    story: 'Placement cell surveys 36 placed students: mean package 7.2 LPA, sd 1.2. Bare 7.2 pretends exactness; another random 36 would differ. Honest version: SE = 1.2/sqrt(36) = 0.2; 95% t interval (df = 35, t* = 2.03): 7.2 +/- 0.406 = (6.79, 7.61) LPA. The interval shows estimate plus sampling noise, what comparing colleges need.',
    analogy: 'Fielder judging skied ball: moves to a zone, not one blade of grass. Wider zone (higher confidence) catches more, locates less precisely; more data shrinks zone. 95% describes method over many catches, not this ball.',
    realWorldImpact: 'Exit polls report vote share +/- margin of error; trials report effects with 95% CIs; A/B tests decide launches from conversion intervals. Magnitude plus precision.',
  },
  coreConcept: {
    headline: 'An Estimate Without Its Uncertainty Is Only Half an Answer',
    explanation: 'Sampling distribution; its SD is the standard error, SE = s/sqrt(n) for means (quadruple n, halve SE). CI = estimate +/- critical value x SE: z* if sigma known or n large, t* (df = n-1) if estimated. Frequentist 95%: the procedure captures the fixed parameter in 95% of repeated constructions. Width rises with confidence and s, falls with sqrt(n).',
    keyPillars: [
      { title: '1. Standard Error Measures Sampling Noise', description: 'SE = s/sqrt(n): how much sample means bounce around the population mean. The ruler every interval and test is built from.' },
      { title: '2. Interval = Estimate +/- Critical Value x SE', description: 'z* = 1.96 (95%, sigma known); t* larger (2.03 at df 35, 2.23 at df 10), paying for estimated sigma. 99%: z* = 2.576, wider.' },
      { title: '3. The 95% Is About the Method', description: 'Repeated sampling: 95% of constructed intervals capture the fixed parameter. Not a 95% probability the parameter lies in this interval.' },
      { title: '4. CIs and P-values Are Two Views of One Idea', description: 'Outside the 95% CI means two-sided p < 0.05 against that null. The CI also shows effect size and precision: report it, not just significance.' },
    ],
  },
  interactiveType: 'confidence-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: Sampling Distributions, Critical Values, and Duality',
    deepDive: '1. Sampling distribution and CLT: means are approximately Normal.\n• x-bar approx Normal(mu, sigma/sqrt(n)) for moderate n, even when raw data are not Normal\n• Replacing sigma by s: (x-bar - mu)/(s/sqrt(n)) follows t with n-1 df\n• Inverting P(-t* <= (x-bar - mu)/SE <= t*) = 0.95 gives x-bar +/- t*SE\n\n2. Worked example: placement packages.\n• Mean 7.2 LPA, s = 1.2, n = 36: SE = 1.2/6 = 0.2; t* (0.975, df 35) = 2.030; margin = 0.406\n• 95% t CI = (6.794, 7.606); z* = 1.96 gives (6.808, 7.592), ignoring uncertainty in s\n• Quadruple n to 144: SE halves to 0.1 and width roughly halves (1/sqrt(n) law)\n\n3. Width drivers and correct interpretation.\n• Width = 2 x critical value x s/sqrt(n): up with confidence and s, down with sqrt(n)\n• Doubling n multiplies width by 1/sqrt(2) = 0.71, not one half\n• 95% = procedure success rate over repeated samples; parameter fixed, interval contains it or not\n\n4. Proportion interval (Wald) and its conditions.\n• p-hat = 0.62 from n = 400 voters: SE = sqrt(0.62 x 0.38/400) = 0.0243\n• Margin = 1.96 x 0.0243 = 0.0476; 95% CI = (0.572, 0.668)\n• Check np and n(1-p) both >= about 10; p-hat near 0/1, small n: Wilson/exact intervals\n\n5. Duality, p-values, and the bootstrap.\n• Null inside 95% CI: two-sided p > 0.05; outside: p < 0.05 (marks CI (69.87, 75.46), p = 0.0595 vs 70)\n• p = P(data at least as extreme | H0 true); not P(H0 true), not effect size; 0.04 vs 0.06 is no cliff\n• Bootstrap: resample with replacement thousands of times, recompute statistic, 2.5th/97.5th percentiles = 95% CI; works for medians\n\nSample → estimate + SE → critical value (t or z) → interval → interpret the procedure → decide on magnitude + precision',
    bulletPoints: [
      'Sampling distribution: statistic over repeated samples; its SD is the standard error.',
      'Width drivers: up with confidence level and s; down like 1/sqrt(n), diminishing returns.',
      'z vs t: t with df = n-1 whenever sigma is estimated (almost always); t approaches z as n grows.',
      'Correct interpretation: 95% of intervals built this way over repeated samples contain the fixed parameter.',
      'Duality: null value inside 95% CI gives two-sided p > 0.05; outside gives p < 0.05.',
      'p misconceptions: not P(H0 true), not effect importance; p = 0.04 vs 0.06 is no cliff edge.',
    ],
    equations: [
      'SE(\\bar{x}) = \\frac{s}{\\sqrt{n}}, \\quad \\bar{x} \\approx N\\!\\left(\\mu, \\frac{\\sigma}{\\sqrt{n}}\\right) \\text{ (CLT)}',
      '\\text{CI} = \\bar{x} \\pm t^{*}_{1-\\alpha/2,\\,n-1} \\cdot \\frac{s}{\\sqrt{n}} \\quad \\text{(or } z^{*} \\text{ if } \\sigma \\text{ known)}',
      '\\hat{p} \\pm z^{*} \\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\quad \\text{(Wald interval for a proportion)}',
      'p\\text{-value} = P(\\text{test statistic at least as extreme as observed} \\mid H_0 \\text{ true})',
      '\\text{width} = 2 \\cdot t^{*} \\cdot \\frac{s}{\\sqrt{n}} \\;\\propto\\; \\frac{s}{\\sqrt{n}}',
    ],
  },
  codeExamples: [
    {
      title: 'SciPy t.interval and norm.interval for a Mean',
      description: 'Placement-package interval via stats.t.interval and stats.norm.interval.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

mean, s, n = 7.2, 1.2, 36          # LPA, from 36 placed students
se = s / np.sqrt(n)
print(f"Standard error: {se:.3f} LPA")

t_low, t_high = stats.t.interval(0.95, df=n - 1, loc=mean, scale=se)
z_low, z_high = stats.norm.interval(0.95, loc=mean, scale=se)
print(f"95% t interval: ({t_low:.3f}, {t_high:.3f}) LPA")
print(f"95% z interval: ({z_low:.3f}, {z_high:.3f}) LPA")
print(f"t critical (df=35): {stats.t.ppf(0.975, df=35):.3f}")
print(f"z critical:         {stats.norm.ppf(0.975):.3f}")`,
      lineExplanations: [
        { line: 4, text: 'Sample mean, sample SD, and sample size from the placement survey.' },
        { line: 5, text: 'SE = s/sqrt(n) = 1.2/6 = 0.2 LPA.' },
        { line: 8, text: 't.interval with df = 35 accounts for estimating sigma by s.' },
        { line: 9, text: 'norm.interval treats sigma as known, giving a slightly narrower interval.' },
        { line: 12, text: 't* = 2.030 at df 35, a little larger than z* = 1.960.' },
      ],
      output: `Standard error: 0.200 LPA
95% t interval: (6.794, 7.606) LPA
95% z interval: (6.808, 7.592) LPA
t critical (df=35): 2.030
z critical:         1.960`,
    },
    {
      title: 'CI–P-value Duality on Raw Data',
      description: 'Twelve students\' marks: 95% CI contains 70, matching the non-significant t-test vs mu = 70.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

marks = np.array([68, 72, 75, 70, 80, 65, 78, 74, 71, 69, 77, 73], dtype=float)
n = len(marks)
mean, se = marks.mean(), stats.sem(marks)
low, high = stats.t.interval(0.95, df=n - 1, loc=mean, scale=se)
print(f"n = {n}, mean = {mean:.2f}, SE = {se:.3f}")
print(f"95% CI: ({low:.2f}, {high:.2f})")

t_stat, p_value = stats.ttest_1samp(marks, popmean=70)
print(f"t-test vs 70: t = {t_stat:.3f}, p = {p_value:.4f}")
print("70 inside CI:", low <= 70 <= high, "| p > 0.05:", p_value > 0.05)`,
      lineExplanations: [
        { line: 4, text: 'Raw marks for 12 students; mean is 72.67.' },
        { line: 6, text: 'stats.sem computes s/sqrt(n) with ddof=1 by default.' },
        { line: 7, text: '95% t interval with df = 11.' },
        { line: 11, text: 'One-sample t-test of H0: mu = 70.' },
        { line: 13, text: 'Duality check: 70 is inside the CI exactly when p > 0.05.' },
      ],
      output: `n = 12, mean = 72.67, SE = 1.269
95% CI: (69.87, 75.46)
t-test vs 70: t = 2.101, p = 0.0595
70 inside CI: True | p > 0.05: True`,
    },
    {
      title: 'Proportion Interval and Bootstrap Interval',
      description: 'Wald vote-share interval, then bootstrap percentile interval with no SE formula.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

# Proportion: 248 of 400 voters support a candidate
p_hat, n = 248 / 400, 400
se_p = np.sqrt(p_hat * (1 - p_hat) / n)
margin = stats.norm.ppf(0.975) * se_p
print(f"p-hat = {p_hat:.2f}, SE = {se_p:.4f}")
print(f"95% CI: ({p_hat - margin:.3f}, {p_hat + margin:.3f})")

# Bootstrap: resample the 12 marks with replacement
marks = np.array([68, 72, 75, 70, 80, 65, 78, 74, 71, 69, 77, 73], dtype=float)
rng = np.random.default_rng(42)
boot_means = [rng.choice(marks, size=len(marks), replace=True).mean()
              for _ in range(10000)]
low, high = np.percentile(boot_means, [2.5, 97.5])
print(f"Bootstrap 95% CI for mean marks: ({low:.2f}, {high:.2f})")`,
      lineExplanations: [
        { line: 5, text: 'Sample proportion 248/400 = 0.62.' },
        { line: 6, text: 'SE for a proportion: sqrt(p(1-p)/n) = 0.0243.' },
        { line: 7, text: 'Margin of error uses z* = 1.96 for 95% confidence.' },
        { line: 13, text: 'Fixed seed makes the bootstrap reproducible.' },
        { line: 14, text: 'Each resample draws 12 marks with replacement and recomputes the mean.' },
        { line: 16, text: 'Percentile interval: middle 95% of bootstrap means.' },
      ],
      output: `p-hat = 0.62, SE = 0.0243
95% CI: (0.572, 0.668)
Bootstrap 95% CI for mean marks: (70.33, 75.00)`,
    },
  ],
  commonMistakes: [
    { mistake: 'Saying "there is a 95% probability the true mean is in this interval".', why: 'Parameter fixed, computed interval fixed: it contains the parameter or not. No probability remains.', correction: 'Say: 95% of intervals constructed this way over repeated samples contain the true mean.' },
    { mistake: 'Reading p = 0.03 as "3% probability H0 is true" or "97% probability the effect is real".', why: 'p conditions on H0 being true; inverting it needs priors (Bayes).', correction: 'p = P(data this extreme or more | H0 true). Report with effect size and CI.' },
    { mistake: 'Treating p = 0.049 as discovery and p = 0.051 as nothing.', why: 'The 0.05 threshold is a convention; evidence changes continuously with p.', correction: 'Report exact p-values and intervals; near-identical p-values, near-identical conclusions.' },
    { mistake: 'Confusing standard deviation with standard error.', why: 'SD describes individual spread; SE = s/sqrt(n) describes sample-mean spread.', correction: 'SD describes data; SE describes estimate precision. Error bars must say which.' },
    { mistake: 'Expecting doubling n to halve the interval width.', why: 'Width shrinks like 1/sqrt(n): doubling n multiplies width by 0.71.', correction: 'Quadruple n to halve the width; budget sample size with the square-root law.' },
    { mistake: 'Using z* = 1.96 with a tiny sample and estimated s.', why: 'Ignoring uncertainty in s makes intervals too narrow, coverage below nominal.', correction: 'Use t* with df = n-1 when sigma is estimated; at n = 12, t* = 2.20, not 1.96.' },
    { mistake: 'Assuming overlapping 95% CIs prove two means do not differ significantly.', why: 'Overlap of separate intervals is stricter than the test of the difference.', correction: 'Compute a CI for the difference itself; modest overlap can still mean p < 0.05.' },
    { mistake: 'Building a Wald proportion interval when p-hat is near 0 or 1 with small n.', why: 'Normal approximation breaks down; limits can fall outside [0, 1].', correction: 'Check np and n(1-p) are at least about 10, or use Wilson/exact intervals.' },
  ],
  thinkingStrategies: [
    { question: 'A report gives mean 7.2 LPA, 95% CI (6.79, 7.61). What two things does the interval tell you that the mean alone does not?', context: 'Comparing placement claims of two colleges.', reasoning: 'Centre = magnitude, width = precision. Rival 7.0, CI (6.9, 7.1), is far more precise; intervals overlap heavily.', ruleOfThumb: 'Read magnitude plus precision; never rank point estimates whose intervals overlap substantially.' },
    { question: 'You need half the margin of error. How much more data must you collect?', context: 'Planning a survey budget; current n = 100.', reasoning: 'Margin scales as 1/sqrt(n), so halving it needs 4x the sample: n = 400.', ruleOfThumb: 'Precision is bought with the square of n; plan n from the target margin.' },
    { question: 'p = 0.001 but the CI for the improvement is (0.01, 0.03) marks. Act on it?', context: 'Huge online-course A/B test finds a significant, microscopic gain.', reasoning: 'Significance: effect probably non-zero. Interval: at most 0.03 marks, practically irrelevant.', ruleOfThumb: 'Decide from interval endpoints (worst plausible case), not the p-value alone.' },
  ],
  quiz: [
    { id: 'q1', question: 'Sample SD s = 12, n = 36. The standard error of the mean is:', options: ['12', '2', '0.33', '72'], correctIndex: 1, explanation: 'SE = s/sqrt(n) = 12/6 = 2.' },
    { id: 'q2', question: 'Mean 72, s = 12, n = 36. Using z* = 1.96, the 95% CI is approximately:', options: ['(68.08, 75.92)', '(60, 84)', '(70.04, 73.96)', '(71.67, 72.33)'], correctIndex: 0, explanation: 'SE = 2, margin = 1.96 x 2 = 3.92, CI = 72 +/- 3.92 = (68.08, 75.92).' },
    { id: 'q3', question: 'The correct frequentist interpretation of a 95% CI is:', options: ['95% probability the parameter is in this interval.', '95% of the data lie in this interval.', '95% of intervals built this way over repeated samples contain the fixed parameter.', 'The parameter is in this interval 95% of the time.'], correctIndex: 2, explanation: '95% is the procedure\'s long-run success rate; parameter and computed interval are both fixed.' },
    { id: 'q4', question: 'Which change makes a CI narrower, all else equal?', options: ['Raising confidence from 95% to 99%', 'Increasing sample SD', 'Quadrupling n', 'Using t instead of z'], correctIndex: 2, explanation: 'Width is proportional to s/sqrt(n) and critical value. Quadrupling n halves SE; others widen.' },
    { id: 'q5', question: 'To halve the margin of error you must multiply n by:', options: ['2', '4', '8', '1.96'], correctIndex: 1, explanation: 'Margin scales as 1/sqrt(n); halving it needs sqrt(n) doubled, i.e. n x 4.' },
    { id: 'q6', question: 'A 95% CI for mu is (69.87, 75.46). A two-sided test of H0: mu = 70 at alpha = 0.05 will:', options: ['Reject H0, p < 0.05', 'Not reject H0, p > 0.05', 'Reject H0 because 70 is near the edge', 'Be impossible to determine'], correctIndex: 1, explanation: 'Duality: null values inside the 95% CI are not rejected at alpha = 0.05 (here p = 0.0595).' },
    { id: 'q7', question: 'A p-value of 0.03 means:', options: ['3% probability H0 is true.', '97% probability the effect is real.', 'If H0 were true, data this extreme or more would occur 3% of the time.', 'The effect size is 3%.'], correctIndex: 2, explanation: 'p = P(data at least as extreme | H0 true). Not a probability about H0, not effect size.' },
    { id: 'q8', question: 'p-hat = 0.62, n = 400. SE of the proportion is approximately:', options: ['0.62', '0.0485', '0.0243', '0.00155'], correctIndex: 2, explanation: 'SE = sqrt(0.62 x 0.38/400) = 0.0243; margin = 1.96 x 0.0243 = 0.0476.' },
    { id: 'q9', question: 'Why use a t critical value instead of z for small samples?', options: ['t intervals are always narrower.', 'Estimating sigma by s adds uncertainty, and t has heavier tails to account for it.', 'z only works for proportions.', 't does not need a sample SD.'], correctIndex: 1, explanation: 'df = n-1: t* exceeds z* (2.20 vs 1.96 at n = 12), widening interval, maintaining coverage.' },
    { id: 'q10', question: 'The bootstrap builds a CI by:', options: ['Assuming the data are Normal.', 'Resampling the observed data with replacement many times and taking percentiles of the statistic.', 'Collecting a second independent sample.', 'Using only the sample minimum and maximum.'], correctIndex: 1, explanation: 'Bootstrap resamples mimic repeated sampling, giving intervals without SE formulas, e.g. for medians.' },
  ],
  summary: {
    takeaways: [
      'SE = s/sqrt(n): how much a sample mean bounces around the population mean.',
      'CI = estimate +/- critical x SE; t (df=n-1) when sigma estimated.',
      '95% confidence describes the procedure, not a probability about this interval.',
      'Width grows with confidence and s; shrinks only like 1/sqrt(n).',
      'Duality: null inside 95% CI gives p > 0.05; outside, p < 0.05.',
      'p = P(data this extreme | H0 true); not P(H0), not effect size.',
      'Proportion SE = sqrt(p(1-p)/n); check counts before trusting Wald intervals.',
      'Bootstrap percentile intervals need no SE formula; work for medians too.',
    ],
    nextUpText: '3.11 Introduction to Statistical Modelling — assembling estimation, testing, and uncertainty into the bigger craft of building models, and the bias-variance tradeoff.',
  },
  prevTopic: { slug: 'anova', title: '3.9 ANOVA (Analysis of Variance)' },
  nextTopic: { slug: 'statistical-modelling', title: '3.11 Introduction to Statistical Modelling' },
};
