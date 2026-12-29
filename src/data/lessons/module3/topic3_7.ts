import { LessonContent } from '@/types/lesson';

export const topic3_7: LessonContent = {
  id: 'm3-t7',
  topicNumber: '3.7',
  slug: 'probability-distributions',
  moduleId: 'module-3',
  title: 'Probability Distributions',
  subtitle: 'Theoretical models for random variables: PMF, PDF, CDF, and choosing distributions',
  estimatedMinutes: 45,
  difficulty: 'Intermediate',
  tags: [
    'Probability Distributions',
    'Random Variables',
    'Discrete vs Continuous',
    'PMF',
    'PDF',
    'CDF',
    'Binomial Distribution',
    'Poisson Distribution',
    'Normal Distribution',
    'Exponential Distribution',
    'Uniform Distribution',
    'Expected Value and Variance',
    'scipy.stats',
    'Central Limit Theorem',
  ],
  objectives: [
    'Distinguish empirical distributions (Topic 3.2) from theoretical probability models (Topic 3.7).',
    'Classify random variables discrete vs continuous; read PMF, PDF, CDF correctly.',
    'Model fixed-trial counts (Binomial) and interval counts (Poisson), with mean/variance.',
    'Model measurements (Normal), waiting times (Exponential), equally likely values (Uniform).',
    'Choose distributions from word problems; compute pmf/pdf/cdf/ppf/rvs in scipy.stats.',
    'State CLT preview: sample means approach Normal, SE = sigma/sqrt(n).',
  ],
  hook: {
    title: 'Will the Canteen Queue Clear Before Your Next Lecture?',
    story: '1:05 pm, canteen billing queue; lecture at 1:30. Average 4 students join per minute. You need probabilities for minutes not yet happened: at most 2 arrivals next minute? 8 or more? Wait over 3 minutes? A Poisson model (lambda = 4) answers from formula, not counted rows: P(at most 2) = 0.2381, P(8+) = 0.0511.',
    analogy: 'Topic 3.2 was a photograph of a crowd: where people stood, spread, lean. Topic 3.7 is the rulebook generating the crowd, loaded dice deciding where the next person stands. Photograph: past. Rulebook: future, with uncertainty.',
    realWorldImpact: 'Distributions power A/B test design, server capacity, quality control (defects in 500 chips), insurance, flood risk, and probabilistic ML. Wrong model, silently wrong risk.',
  },
  coreConcept: {
    headline: 'A Probability Distribution Is a Theoretical Model That Assigns Probabilities to Every Possible Outcome of a Random Variable',
    explanation: 'X: numerical outcome of a random process. Discrete (countable): PMF p(x) = P(X = x), probabilities sum to 1. Continuous (interval values): PDF f(x) is density, not probability; P(a < X < b) = area under curve, total area 1, P(exact value) = 0. Shared: CDF F(x) = P(X <= x), mean E[X], variance Var(X). Binomial, Poisson, Normal, Exponential, Uniform.',
    keyPillars: [
      {
        title: '1. Discrete Counts Get a PMF; Continuous Measurements Get a PDF',
        description: 'Counts (defects, arrivals) use PMF: bar heights are probabilities summing to 1. Measurements use PDF: height is density, can exceed 1; only areas are probabilities.',
      },
      {
        title: '2. The CDF Answers "At Most" and "At Least" Questions',
        description: 'F(x) = P(X <= x) accumulates from the left. Intervals: F(b) - F(a). Right tail: 1 - F(x). scipy: cdf, sf, ppf (quantiles).',
      },
      {
        title: '3. Each Model Matches a Story, Not Just a Shape',
        description: 'Binomial: fixed n trials, p each. Poisson: constant rate lambda per interval. Normal: symmetric around mu, spread sigma. Exponential: waiting time. Uniform: [a, b] equally likely. Story first.',
      },
      {
        title: '4. Mean and Variance Come Free With the Parameters',
        description: 'Binomial mean np, var np(1-p). Poisson mean = var = lambda. Normal mu, sigma^2. Exponential 1/lambda, 1/lambda^2. Uniform (a+b)/2, (b-a)^2/12. Violations suggest wrong model.',
      },
    ],
  },
  interactiveType: 'probability-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: PMF, PDF, CDF, the Four Core Models, and a Central Limit Theorem Preview',
    deepDive: '1. PMF, PDF, CDF: three views of one model.\n• Discrete PMF: p(x) = P(X = x) >= 0, sum p(x) = 1, E[X] = sum x p(x)\n• Continuous PDF: f(x) >= 0, total area 1, P(a <= X <= b) = integral from a to b; P(X = c) = 0\n• CDF: F(x) = P(X <= x); staircase (discrete) or smooth S-curve (continuous)\n\n2. Binomial and Poisson: two kinds of counts.\n• Binomial P(X = k) = C(n,k) p^k (1-p)^(n-k): fixed n independent trials, hard maximum n\n• Example n = 10, p = 0.3: P(X = 3) = 120 x 0.027 x 0.0823543 = 0.2668; P(X <= 3) = 0.6496; mean np = 3, var np(1-p) = 2.1\n• Poisson P(X = k) = e^(-lambda) lambda^k/k!: constant rate, fixed interval, no maximum\n• Example lambda = 4: P(X = 2) = e^-4 x 16/2 = 0.1465; P(X <= 2) = 0.2381; P(X >= 8) = 0.0511; mean = var = 4\n• Count variance far above mean: overdispersed, plain Poisson fits badly\n\n3. Normal: symmetric measurements, standardise with z.\n• X ~ N(mu, sigma^2); z = (x - mu)/sigma converts to standard Normal (mu = 0, sigma = 1)\n• Marks mu = 70, sigma = 10: f(70) = 1/(10 sqrt(2pi)) = 0.0399 density; P(exactly 70) = 0\n• P(60 < X < 80) = 0.6827 (mu +/- 1 sigma); P(X > 85) = P(z > 1.5) = 0.0668\n• 95th percentile = mu + 1.645 sigma = 86.45; 68.27/95.45/99.73% within 1/2/3 sigma\n\n4. Exponential and Uniform: waiting and equally likely.\n• Exponential f(t) = lambda e^(-lambda t), t >= 0; F(t) = 1 - e^(-lambda t); mean 1/lambda, var 1/lambda^2\n• Buses mean 2 min (lambda = 0.5): P(wait <= 1) = 1 - e^-0.5 = 0.3935; P(wait > 3) = e^-1.5 = 0.2231\n• Median ln(2)/lambda = 1.386 < mean 2 (right-skewed); memoryless: elapsed wait changes nothing\n• Uniform[a, b]: density 1/(b-a), probability = length ratio; P(within 15 of 60 min) = 15/60 = 0.25\n\n5. Choosing a model, and the CLT preview.\n• Count or measurement/wait? Fixed trials (Binomial) or fixed window (Poisson)?\n• Check mean-variance relationships, shape, support (negatives possible? maximum?)\n• scipy loc/scale: norm(loc=mu, scale=sigma); expon(scale=1/lambda); cdf/sf/ppf/rvs for all\n• CLT: sample mean approx Normal(mu, sigma^2/n), SE = sigma/sqrt(n); Exponential mean 2, sd 2, n = 36: SE = 0.333\n\nIdentify variable → count/measurement/wait → pick model → check mean/variance/support → cdf/sf/ppf in scipy',
    bulletPoints: [
      'Empirical vs theoretical: 3.2 described collected data; 3.7 models the process, pricing unobserved outcomes.',
      'PMF heights are probabilities; PDF heights are densities. Probability = PDF area; total 1; P(exact) = 0.',
      'CDF F(x) = P(X <= x); interval F(b) - F(a); tail 1 - F(x). scipy: cdf, sf, ppf, rvs.',
      'Binomial(n, p): fixed trials, mean np, var np(1-p). Poisson(lambda): fixed interval, mean = var = lambda.',
      'Normal(mu, sigma): z = (x - mu)/sigma; 68.27%, 95.45%, 99.73% within 1, 2, 3 sigma.',
      'Exponential(lambda): waiting time, mean 1/lambda, var 1/lambda^2, memoryless. Uniform[a, b]: density 1/(b-a), length-ratio probabilities.',
      'scipy trap: loc = shift; scale = sigma (Normal) but 1/lambda = mean (Exponential).',
      'CLT: sample means tend to Normal(mu, sigma^2/n), finite variance assumed; foundation for 3.8 testing.',
    ],
    equations: [
      'p(x) = P(X = x), \\quad \\sum_x p(x) = 1, \\quad E[X] = \\sum_x x\\,p(x) \\quad (\\text{discrete PMF})',
      'P(a \\le X \\le b) = \\int_a^b f(x)\\,dx, \\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1, \\quad F(x) = P(X \\le x) \\quad (\\text{continuous PDF and CDF})',
      'P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\quad E[X] = np, \\quad \\text{Var}(X) = np(1-p) \\quad (\\text{Binomial})',
      'P(X = k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}, \\quad E[X] = \\text{Var}(X) = \\lambda \\quad (\\text{Poisson})',
      'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-(x-\\mu)^2/(2\\sigma^2)}, \\quad z = \\frac{x - \\mu}{\\sigma} \\quad (\\text{Normal})',
      'f(t) = \\lambda e^{-\\lambda t} \\ (t \\ge 0), \\quad F(t) = 1 - e^{-\\lambda t}, \\quad E[T] = \\frac{1}{\\lambda}, \\quad \\text{Var}(T) = \\frac{1}{\\lambda^2} \\quad (\\text{Exponential})',
      '\\bar{X} \\approx N\\left(\\mu, \\frac{\\sigma^2}{n}\\right), \\quad \\text{SE} = \\frac{\\sigma}{\\sqrt{n}} \\quad (\\text{Central Limit Theorem preview})',
    ],
  },
  codeExamples: [
    {
      title: 'Discrete Models with scipy.stats: Binomial and Poisson PMF/CDF',
      description: 'Binomial guessing (n = 10, p = 0.3) and Poisson arrivals (lambda = 4): exact, cumulative, tail probabilities.',
      language: 'python',
      code: `from scipy import stats

# Binomial: X = correct answers in n=10 guesses, p=0.3 each
n, p = 10, 0.3
print(f"P(X = 3)  = {stats.binom.pmf(3, n, p):.4f}")
print(f"P(X <= 3) = {stats.binom.cdf(3, n, p):.4f}")
print(f"P(X >= 8) = {stats.binom.sf(7, n, p):.4f}")  # sf(k) = P(X > k)
print(f"Mean = {n * p:.1f}, Variance = {n * p * (1 - p):.2f}")

# Poisson: Y = arrivals in one minute, average rate lambda = 4
lam = 4
print(f"P(Y = 2)  = {stats.poisson.pmf(2, lam):.4f}")
print(f"P(Y <= 2) = {stats.poisson.cdf(2, lam):.4f}")
print(f"P(Y >= 8) = {stats.poisson.sf(7, lam):.4f}")
print(f"Mean = Variance = {lam}")`,
      lineExplanations: [
        { line: 4, text: 'Binomial parameters: fixed n = 10 trials, success probability p = 0.3 per trial.' },
        { line: 5, text: 'binom.pmf(k, n, p) is P(X = k): C(10,3) * 0.3^3 * 0.7^7 = 0.2668.' },
        { line: 6, text: 'binom.cdf(3, n, p) accumulates P(X <= 3) = 0.6496.' },
        { line: 7, text: 'sf is the survival function P(X > k), so P(X >= 8) = sf(7) = 0.0016 - note the off-by-one.' },
        { line: 8, text: 'Binomial mean np = 3.0 and variance np(1-p) = 2.10, straight from the parameters.' },
        { line: 11, text: 'Poisson rate lambda = 4 arrivals per minute; there is no fixed number of trials.' },
        { line: 12, text: 'poisson.pmf(2, 4) = e^-4 * 4^2 / 2! = 0.1465.' },
        { line: 14, text: 'P(Y >= 8) = sf(7) = 0.0511: a queue-explosion minute about 5% of the time.' },
      ],
      output: `P(X = 3)  = 0.2668
P(X <= 3) = 0.6496
P(X >= 8) = 0.0016
Mean = 3.0, Variance = 2.10
P(Y = 2)  = 0.1465
P(Y <= 2) = 0.2381
P(Y >= 8) = 0.0511
Mean = Variance = 4`,
    },
    {
      title: 'Continuous Models: Normal, Exponential and Uniform PDF/CDF/PPF',
      description: 'Normal marks, Exponential bus wait, Uniform arrival; loc/scale, pdf as density.',
      language: 'python',
      code: `from scipy import stats

# Normal marks: mu = 70, sigma = 10  ->  loc = mu, scale = sigma
mu, sigma = 70, 10
print(f"pdf at 70 (density)   = {stats.norm.pdf(70, mu, sigma):.4f}")
print(f"P(60 < X < 80)        = {stats.norm.cdf(80, mu, sigma) - stats.norm.cdf(60, mu, sigma):.4f}")
print(f"P(X > 85)             = {stats.norm.sf(85, mu, sigma):.4f}")
print(f"95th percentile (ppf) = {stats.norm.ppf(0.95, mu, sigma):.2f}")

# Exponential wait: mean 2 min -> lambda = 0.5, scipy scale = 1/lambda = 2
print(f"P(wait <= 1) = {stats.expon.cdf(1, scale=2):.4f}")
print(f"P(wait > 3)  = {stats.expon.sf(3, scale=2):.4f}")
print(f"Median wait  = {stats.expon.ppf(0.5, scale=2):.4f} min")

# Uniform arrival in [0, 60] minutes: loc = 0, scale = width = 60
print(f"P(arrive < 15) = {stats.uniform.cdf(15, loc=0, scale=60):.4f}")
print(f"Uniform density = {stats.uniform.pdf(30, loc=0, scale=60):.4f}")`,
      lineExplanations: [
        { line: 5, text: 'norm.pdf(70, 70, 10) = 1 / (10 * sqrt(2*pi)) = 0.0399. This is a density, NOT P(X = 70), which is 0.' },
        { line: 6, text: 'Interval probability = area = CDF(80) - CDF(60) = 0.6827, the mu +/- 1 sigma rule.' },
        { line: 7, text: 'sf(85) = P(X > 85) = P(z > 1.5) = 0.0668.' },
        { line: 8, text: 'ppf is the inverse CDF: the mark below which 95% of students fall is 86.45.' },
        { line: 11, text: 'Exponential in scipy takes scale = mean = 1/lambda = 2, not lambda itself. P(wait <= 1) = 1 - e^-0.5 = 0.3935.' },
        { line: 13, text: 'Median = ppf(0.5) = ln(2) / 0.5 = 1.3863 minutes, below the mean of 2 because of right skew.' },
        { line: 16, text: 'Uniform CDF is length ratio: 15/60 = 0.2500.' },
        { line: 17, text: 'Constant density 1/60 = 0.0167 everywhere on [0, 60].' },
      ],
      output: `pdf at 70 (density)   = 0.0399
P(60 < X < 80)        = 0.6827
P(X > 85)             = 0.0668
95th percentile (ppf) = 86.45
P(wait <= 1) = 0.3935
P(wait > 3)  = 0.2231
Median wait  = 1.3863 min
P(arrive < 15) = 0.2500
Uniform density = 0.0167`,
    },
    {
      title: 'Simulating with rvs and Seeing the Central Limit Theorem',
      description: 'rvs simulation, plus CLT: means of 36 skewed Exponential waits look Normal.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

# rvs = random variates (simulation); random_state makes it reproducible
print("Binomial draws:", stats.binom.rvs(10, 0.3, size=5, random_state=42))
print("Normal draws:  ", np.round(stats.norm.rvs(70, 10, size=3, random_state=42), 2))

# CLT: population is Exponential(mean=2, sd=2) - strongly right-skewed
rng = np.random.default_rng(42)
sample_means = rng.exponential(scale=2.0, size=(10000, 36)).mean(axis=1)
print(f"Mean of sample means = {sample_means.mean():.4f}  (theory: 2.0000)")
print(f"SD of sample means   = {sample_means.std(ddof=1):.4f}  (theory: 2/sqrt(36) = {2 / np.sqrt(36):.4f})")`,
      lineExplanations: [
        { line: 5, text: 'binom.rvs draws 5 simulated counts of correct answers; the seed fixes the sequence [2 5 4 3 2].' },
        { line: 6, text: 'norm.rvs(70, 10) draws simulated marks around mu = 70 with sigma = 10.' },
        { line: 9, text: 'A seeded NumPy generator so the simulation below is reproducible.' },
        { line: 10, text: '10000 samples, each of 36 Exponential waits; .mean(axis=1) gives 10000 sample means.' },
        { line: 11, text: 'Sample means centre on the population mean 2 (simulated 1.9962).' },
        { line: 12, text: 'Their spread matches the standard error sigma/sqrt(n) = 0.3333 (simulated 0.3342), and their histogram is bell-shaped despite the skewed population - the CLT.' },
      ],
      output: `Binomial draws: [2 5 4 3 2]
Normal draws:   [74.97 68.62 76.48]
Mean of sample means = 1.9962  (theory: 2.0000)
SD of sample means   = 0.3342  (theory: 2/sqrt(36) = 0.3333)`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Reading a PDF height as a probability: "norm.pdf(70, 70, 10) = 0.0399, so P(mark = 70) = 3.99%."',
      why: 'PMF heights are probabilities, tempting the same reading for PDF curves.',
      correction: 'P(exactly 70) = 0; 0.0399 is density per mark. Area gives probability: P(60 < X < 80) = 0.6827.',
      wrongCode: 'p = stats.norm.pdf(70, 70, 10)  # 0.0399 is NOT a probability',
      correctCode: 'p = stats.norm.cdf(71, 70, 10) - stats.norm.cdf(69, 70, 10)  # area = probability',
    },
    {
      mistake: 'Confusing this topic with Topic 3.2 and describing a histogram\'s skewness when asked for a probability model.',
      why: 'Both topics use the word distribution.',
      correction: '3.2: empirical shape of observed data. 3.7: theoretical model for future outcomes. Histogram suggests, not is, the model.',
    },
    {
      mistake: 'Using Binomial for arrivals per minute, or Poisson for correct answers out of 10 questions.',
      why: 'Both produce counts, so they look interchangeable.',
      correction: 'Binomial: fixed trials, hard maximum. Poisson: fixed interval, average rate, no maximum count.',
    },
    {
      mistake: 'Passing lambda as the scale of scipy\'s Exponential: stats.expon.cdf(1, scale=0.5) for a mean wait of 2 minutes.',
      why: 'Textbooks use rate lambda; scipy parameterises by scale.',
      correction: 'scipy scale = mean = 1/lambda: mean wait 2 (lambda = 0.5) needs scale=2, P(wait <= 1) = 0.3935.',
      wrongCode: 'stats.expon.cdf(1, scale=0.5)  # models mean wait 0.5, not 2',
      correctCode: 'stats.expon.cdf(1, scale=2)    # scale = 1/lambda = mean wait',
    },
    {
      mistake: 'Off-by-one tail errors for discrete variables: computing P(X >= 8) as 1 - binom.cdf(8, n, p).',
      why: 'The continuous habit P(X >= 8) = 1 - F(8) carries over wrongly.',
      correction: 'cdf(8) includes P(X = 8); use sf(7) for P(X >= 8) = 0.0016 (n = 10, p = 0.3).',
      wrongCode: 'p = 1 - stats.binom.cdf(8, 10, 0.3)  # this is P(X >= 9)',
      correctCode: 'p = stats.binom.sf(7, 10, 0.3)        # sf(k) = P(X > k) = P(X >= 8)',
    },
    {
      mistake: 'Assuming count data must be Poisson even when its variance is far larger than its mean.',
      why: 'Poisson is the default count model taught first.',
      correction: 'Poisson forces mean = variance; mean 4 with variance 20 is overdispersed, tails badly wrong.',
    },
    {
      mistake: 'Applying the Normal model and 68-95-99.7 rule to strongly skewed quantities like waiting times or incomes.',
      why: 'The Normal curve is familiar and one line in scipy.',
      correction: 'Normal waits (mean 2, sigma 2) give P(wait < 0) = 0.1587, impossible. Use Exponential; check support.',
    },
    {
      mistake: 'Thinking the Central Limit Theorem says the original data become Normal when n is large.',
      why: 'The CLT is loosely quoted as everything becomes Normal.',
      correction: 'CLT covers the sample mean/sum, not individuals; Exponential waits stay skewed, means of 36 approx Normal.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Given a word problem, how do you pick between Binomial, Poisson, Normal and Exponential in under a minute?',
      context: 'Exam scenarios: defective items, time between failures, heights.',
      reasoning: 'Fixed trials Binomial; fixed window Poisson; symmetric measurement Normal; waiting Exponential; equally likely Uniform. Check support.',
      ruleOfThumb: 'Story first, shape second: trials Binomial, window Poisson, measurement Normal, waiting Exponential.',
    },
    {
      question: 'A PDF value comes out greater than 1. Is that a bug?',
      context: 'stats.norm.pdf(0, 0, 0.1) returns about 3.99.',
      reasoning: 'Narrow Normal (sigma = 0.1) packs area 1 into a thin spike; peak 1/(sigma sqrt(2pi)) = 3.99.',
      ruleOfThumb: 'PDF heights can exceed 1; areas cannot. A probability above 1 means you read a density.',
    },
    {
      question: 'How do you translate "at least", "at most", "between" and "the top 5%" into scipy calls without sign errors?',
      context: 'Probability question phrased in words rather than symbols.',
      reasoning: 'At most cdf(k); at least: discrete sf(k-1), continuous sf(x); between cdf(b)-cdf(a); top 5% ppf(0.95).',
      ruleOfThumb: 'Symbols before code: cdf = at most, sf = more than, ppf = percentile threshold.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'How does a probability distribution in this topic differ from the "distribution" of Topic 3.2?',
      options: [
        'It does not; both are histograms of collected data.',
        'Topic 3.2 describes the observed shape of collected data; a probability distribution is a theoretical model assigning probabilities to possible outcomes.',
        'Probability distributions only apply to categorical data.',
        'Topic 3.2 distributions have means, probability distributions do not.',
      ],
      correctIndex: 1,
      explanation: '3.2 empirical (data in hand); 3.7 theoretical model, e.g. Poisson(lambda = 4), pricing unobserved outcomes.',
    },
    {
      id: 'q2',
      question: 'For a continuous random variable X with PDF f, what is P(X = 70) and what does f(70) mean?',
      options: [
        'P(X = 70) = f(70), the height of the curve.',
        'P(X = 70) = 1 - f(70).',
        'P(X = 70) = 0; f(70) is a density, and only area under the curve over an interval is a probability.',
        'P(X = 70) cannot be discussed for continuous variables at all.',
      ],
      correctIndex: 2,
      explanation: 'Single point: zero width, zero area, zero probability. PDF height is density per unit x.',
    },
    {
      id: 'q3',
      question: 'X is Binomial with n = 20 trials and p = 0.4. What are E[X] and Var(X)?',
      options: [
        'E[X] = 8, Var(X) = 4.8',
        'E[X] = 8, Var(X) = 8',
        'E[X] = 0.4, Var(X) = 0.24',
        'E[X] = 12, Var(X) = 4.8',
      ],
      correctIndex: 0,
      explanation: 'Mean np = 20 x 0.4 = 8; variance np(1-p) = 20 x 0.4 x 0.6 = 4.8.',
    },
    {
      id: 'q4',
      question: 'Arrivals at a help desk average lambda = 3 per hour (Poisson). What is P(no arrivals in an hour)?',
      options: [
        '0.3333',
        '0.0498',
        '0.9502',
        '0.1494',
      ],
      correctIndex: 1,
      explanation: 'P(X = 0) = e^(-3) x 3^0/0! = e^(-3) = 0.0498.',
    },
    {
      id: 'q5',
      question: 'A Poisson count has lambda = 6. Its standard deviation is:',
      options: [
        '6',
        '36',
        '2.449',
        '0.408',
      ],
      correctIndex: 2,
      explanation: 'Mean = variance = lambda = 6, so SD = sqrt(6) = 2.449.',
    },
    {
      id: 'q6',
      question: 'Marks are Normal with mu = 70, sigma = 10. P(X > 85) is approximately:',
      options: [
        '0.9332',
        '0.1587',
        '0.0228',
        '0.0668',
      ],
      correctIndex: 3,
      explanation: 'z = (85 - 70)/10 = 1.5; P(z > 1.5) = 0.0668.',
    },
    {
      id: 'q7',
      question: 'Waiting time is Exponential with lambda = 0.5 per minute (mean 2 minutes). P(wait > 2 minutes) equals:',
      options: [
        'e^(-1) = 0.3679',
        '0.5, because 2 minutes is the mean',
        '1 - e^(-1) = 0.6321',
        'e^(-0.5) = 0.6065',
      ],
      correctIndex: 0,
      explanation: 'P(T > t) = e^(-lambda t) = e^(-1) = 0.3679. Mean is not median; most waits are shorter.',
    },
    {
      id: 'q8',
      question: 'Which scenario is best modelled by a Poisson distribution?',
      options: [
        'Number of correct answers out of 30 fixed questions.',
        'Height of students in a class.',
        'Number of server requests arriving in one second, at a constant average rate.',
        'Time until the next server request.',
      ],
      correctIndex: 2,
      explanation: 'Count, fixed window, constant rate: Poisson. Fixed questions Binomial; height Normal; waiting Exponential.',
    },
    {
      id: 'q9',
      question: 'In scipy, stats.expon.cdf(1, scale=2) models an Exponential distribution with:',
      options: [
        'Rate lambda = 2 and mean 0.5.',
        'Mean 2 (lambda = 0.5), because scale = 1/lambda.',
        'Mean 1 and variance 2.',
        'Standard deviation 2 but mean 0.',
      ],
      correctIndex: 1,
      explanation: 'scipy scale = mean = 1/lambda: scale=2 means lambda = 0.5; cdf(1) = 1 - e^(-0.5) = 0.3935.',
    },
    {
      id: 'q10',
      question: 'A population has mean mu = 50 and sigma = 12 (shape unknown, strongly skewed). For samples of n = 36, the Central Limit Theorem says the sample mean is approximately:',
      options: [
        'Skewed exactly like the population, with SD 12.',
        'Normal with mean 50 and SD 12.',
        'Normal with mean 50 and SD 2.',
        'Uniform between 38 and 62.',
      ],
      correctIndex: 2,
      explanation: 'CLT: approx Normal(mu, sigma^2/n); SE = 12/sqrt(36) = 2. Individual observations remain skewed.',
    },
  ],
  summary: {
    takeaways: [
      '3.2 describes observed data; probability distributions model outcomes before observation.',
      'PMF heights sum to 1; PDF height is density, probability is area.',
      'CDF F(x) = P(X <= x): intervals F(b) - F(a), tails 1 - F(x).',
      'Binomial mean np, var np(1-p); Poisson mean = var = lambda.',
      'Normal: z = (x-mu)/sigma, 68.27/95.45/99.73% rule. Exponential: mean 1/lambda, memoryless.',
      'Choose by story (trials/window/measurement/wait); verify mean-variance relationships and support.',
      'scipy pmf/pdf/cdf/sf/ppf/rvs; mind loc/scale and the discrete sf off-by-one.',
      'CLT: sample means approx Normal(mu, sigma^2/n); engine behind hypothesis testing.',
    ],
    nextUpText:
      '3.8 Hypothesis Testing (t-tests, z-tests) — Using these reference distributions to judge whether an observed sample mean is genuinely different from a claimed value, or just sampling noise: H0 vs H1, p-values, Type I/II errors, and scipy t-tests.',
  },
  prevTopic: {
    slug: 'feature-analysis',
    title: '3.6 Feature Analysis',
  },
  nextTopic: {
    slug: 'hypothesis-testing',
    title: '3.8 Hypothesis Testing (t-tests, z-tests)',
  },
};
