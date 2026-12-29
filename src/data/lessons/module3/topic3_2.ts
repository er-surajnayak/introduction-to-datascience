import { LessonContent } from '@/types/lesson';

export const topic3_2: LessonContent = {
  id: 'm3-t2',
  topicNumber: '3.2',
  slug: 'distributions',
  moduleId: 'module-3',
  title: 'Distributions',
  subtitle:
    'The Architecture of Data: Frequency, Grouping, Histograms, Shape, Modality, Skewness, and Normal Intuition',
  estimatedMinutes: 35,
  difficulty: 'Intermediate',
  tags: [
    'Distributions',
    'Exploratory Data Analysis',
    'Frequency Table',
    'Relative Frequency',
    'Grouped Data',
    'Histograms',
    'Bin Width & Boundaries',
    'Distribution Shapes',
    'Skewness',
    'Modality',
    'Unimodal vs Bimodal',
    'Spread & Concentration',
    'Outliers vs Long Tails',
    'Empirical vs Theoretical',
    'Normal Distribution',
    '68-95-99.7 Rule',
    'Cumulative Frequency',
    'NumPy & Pandas',
    'Matplotlib Preview',
  ],
  objectives: [
    'Read any distribution by center, spread, shape, and unusual values.',
    'Build frequency, relative-frequency, and cumulative-frequency tables; proportions sum to one.',
    'Choose histogram bins deliberately; distinguish histograms from categorical bar charts.',
    'Classify symmetry, skew direction, uniformity, and modality from distribution shape.',
    'Quantify skewness and kurtosis; treat mean–median ordering as tendency, not law.',
    'Apply normal-curve intuition: symmetry, unit area, and 68–95–99.7 rule.',
  ],
  hook: {
    title: 'The Mystery of Two Classrooms: Same Average, Completely Different Realities',
    story: 'Two sections take the same midterm and both average exactly 50.0 marks. Class A scored [45, 47, 49, 50, 50, 51, 53, 55] — everyone clustered tightly. Class B scored [10, 20, 30, 40, 60, 70, 80, 90] — half failed, half excelled. Same mean, opposite realities: the average located the center, but only the distribution revealed how the numbers behaved.',
    analogy: 'A scout reports a river averaging 3 feet deep. A non-swimmer wades in and drowns: it is 6 inches deep across most of its width, with one sudden 25-foot trench. The average was accurate; the distribution was life-critical.',
    realWorldImpact: 'A team reports mean latency 120 ms and declares the service healthy. The distribution is right-skewed: 98% of queries finish in 25 ms, but 2% hit a database lock and take 4,800 ms — thousands of frozen screens hidden inside one average.',
  },
  coreConcept: {
    headline: 'Statistics Summarize the Numbers. Distributions Reveal How the Numbers Behave.',
    explanation:
      'A distribution describes how values of a variable are spread across possible ranges and how frequently those values occur. Rather than compressing thousands of observations into a single number, a distribution provides the complete anatomical blueprint of the dataset across four diagnostic dimensions: Center, Spread, Shape, and Unusual Values.',
    keyPillars: [
      {
        title: '1. Center',
        description:
          'Where do observations tend to cluster or balance? Quantified by the Mean (center of gravity), Median (middle rank), and Mode (highest local frequency).',
      },
      {
        title: '2. Spread',
        description:
          'How widely scattered are the observations around that center? Measured by Range, Interquartile Range (IQR), Variance, and Standard Deviation.',
      },
      {
        title: '3. Shape',
        description:
          'What geometric pattern do the observations trace? Characterized by Symmetry vs Skewness (tail direction) and Modality (number of prominent peaks).',
      },
      {
        title: '4. Unusual Values',
        description:
          'Are there isolated outliers or long asymptotic tails? Critical for identifying measurement artifacts, rare events, or distinct underlying processes.',
      },
    ],
  },
  interactiveType: 'distribution-lab',
  technicalExplanation: {
    title: 'Mathematical Rigor, Binning Mechanics, Shape Diagnostics, and Theoretical Density',
    deepDive: '1. A distribution is the full anatomy, not one number.\n• Four pillars: center, spread, shape, unusual values\n• Classes A and B both average 50.0, yet sample SDs are 3.16 vs 29.28\n• Statistics summarise numbers; distributions reveal how numbers behave\n\n2. Frequency, relative frequency, binning.\n• Frequency fᵢ counts occurrences; relative frequency rfᵢ = fᵢ/n sums to 1.0 — 80 is 3/7 ≈ 42.86% of [60, 70, 70, 80, 80, 80, 90]\n• Continuous data groups into k bins, width w = (max − min)/k, conventionally [a, b), last bin closed\n• Changing bin width changes the picture, never the data; unequal widths must plot density so area stays honest\n\n3. Histogram vs bar chart.\n• Histogram: continuous intervals, bars touch because the axis is a continuum\n• Bar chart: discrete categories with gaps — no numeric between\n• Too few bins hide structure, too many invent noise; check neighbouring counts\n\n4. Shape and modality: name the tail, count peaks.\n• Symmetric: mean ≈ median ≈ mode. Uniform: near-equal frequency, flat profile\n• Right-skewed: bulk low, long right tail, mean typically above median; left-skewed mirrors it\n• Unimodal/bimodal/multimodal count peaks; two peaks suggest mixed subgroups — hypothesis, not proof\n\n5. Skewness and kurtosis: measuring shape.\n• Fisher–Pearson G₁ = [n/((n−1)(n−2))]·Σ[(xᵢ−x̄)/s]³; sign gives tail direction, ≈0 near-symmetric\n• Marks [45…95]: skewness +0.65 (mean 65.5 > median 62.5); symmetric Class A: 0.00\n• Excess kurtosis: tail weight vs normal — 0 normal-like, positive heavier, negative flatter\n• Marks +0.24, Class A −0.05; SciPy bias=False matches Pandas .skew()/.kurt()\n\n6. Outliers, long tails, empirical vs theoretical.\n• Outlier: one atypical point (Tukey fence). Long tail: structural, extremes expected, decaying smoothly\n• Investigate flagged extremes, never blindly delete genuine rare events\n• Empirical distributions come from samples; theoretical ones are equations, like Normal N(μ, σ²)\n\n7. Normal curve and cumulative frequency.\n• f(x) = [1/(σ√(2π))]·exp(−½((x−μ)/σ)²): symmetric, mean = median = mode, area 1.0\n• Empirical rule: 68.27% within μ±1σ, 95.45% within μ±2σ, 99.73% within μ±3σ\n• z = (x−μ)/σ standardises position: mark 95 is z = +1.97, ≈97.5th normal percentile\n• Cumulative F(X) counts observations ≤ X: non-decreasing ogive ending at n\n\nRaw values → frequency table → bins/histogram → shape, skew, modality → outlier vs tail → normal model → threshold answers',
    bulletPoints: [
      'Statistics summarize the numbers; distributions reveal how those numbers are arranged.',
      'A distribution is fully characterized by 4 dimensions: Center, Spread, Shape, and Unusual Values.',
      'Frequency is the raw count; Relative Frequency is the proportion (f_i / n), summing to 1.0.',
      'Histograms plot continuous numerical intervals with touching bars; Bar Charts compare separate categories with gaps.',
      'Changing histogram bin width alters visible visual patterns without changing underlying raw data.',
      'Right-skewed (positive) distributions have longer tails to the right; the Mean is typically pulled above the Median.',
      'Left-skewed (negative) distributions have longer tails to the left; the Mean is typically pulled below the Median.',
      'A bimodal histogram exhibits two prominent peaks; this generates a hypothesis of sub-groups, not automatic proof.',
      'Same center does NOT imply same spread: Class A [45..55] and Class B [10..90] both have Mean = 50.',
      'An outlier is an individual unusual data point; a long tail is an overarching distribution property.',
      'Empirical distributions stem from observed samples; theoretical distributions are mathematical probability models.',
      'The Normal Distribution is symmetric with mean=median=mode; area is 1; 68–95–99.7% fall within 1, 2, and 3 SDs.',
      'Cumulative frequency counts observations at or below threshold X, producing a non-decreasing step curve ending at n.',
    ],
    equations: [
      'Relative Frequency: rf_i = f_i / n',
      'Normal Density: f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} \\exp\\left(-\\frac{1}{2}\\left(\\frac{x - \\mu}{\\sigma}\\right)^2\\right)',
      'Fisher-Pearson Skewness: G_1 = \\frac{n}{(n-1)(n-2)} \\sum_{i=1}^n \\left(\\frac{x_i - \\bar{x}}{s}\\right)^3',
      'Cumulative Frequency: F(X) = \\sum_{x_i \\le X} f_i',
      'Bin Width: w = \\frac{\\max(x) - \\min(x)}{k}',
    ],
  },
  codeExamples: [
    {
      title: 'Exploring Distributions with NumPy, Pandas, and Matplotlib',
      description:
        'Compute central metrics, calculate frequency tables with Pandas value_counts(), and render a histogram with Matplotlib.',
      language: 'python',
      code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# 1. Raw synthetic exam marks (10 students)
marks = np.array([45, 50, 55, 60, 60, 65, 70, 75, 80, 95])

# 2. Compute summary statistics
mean_val = np.mean(marks)
median_val = np.median(marks)
pop_sd = np.std(marks)          # Population SD (ddof=0)
sample_sd = np.std(marks, ddof=1) # Sample SD (ddof=1)

print(f"Count: {len(marks)}")
print(f"Mean: {mean_val:.2f}")
print(f"Median: {median_val:.2f}")
print(f"Population SD: {pop_sd:.2f}")
print(f"Sample SD: {sample_sd:.2f}")

# 3. Frequency & Relative Frequency Table using Pandas
s = pd.Series(marks)
freq_table = pd.DataFrame({
    'Frequency': s.value_counts().sort_index(),
    'Relative_Freq': (s.value_counts(normalize=True).sort_index()),
    'Cum_Freq': s.value_counts().sort_index().cumsum()
})
print("\\nFrequency Distribution Table:")
print(freq_table)

# 4. Generate Histogram using Matplotlib
plt.figure(figsize=(8, 4.5))
counts, bins, patches = plt.hist(
    marks,
    bins=5,
    edgecolor="black",
    color="#0f62fe",
    alpha=0.75
)

# Overlay Mean and Median markers
plt.axvline(mean_val, color="#da1e28", linestyle="--", linewidth=2, label=f"Mean ({mean_val:.1f})")
plt.axvline(median_val, color="#24a148", linestyle="-", linewidth=2, label=f"Median ({median_val:.1f})")

plt.xlabel("Exam Marks")
plt.ylabel("Number of Students (Frequency)")
plt.title("Distribution of Student Marks (5 Bins)")
plt.legend()
plt.grid(axis='y', alpha=0.3)
plt.tight_layout()
plt.show()`,
      lineExplanations: [
        { line: 5, text: 'Create a 1D NumPy array of 10 student test marks.' },
        { line: 8, text: 'Compute arithmetic mean: sum(marks) / 10 = 65.5.' },
        { line: 9, text: 'Compute median: average of 5th and 6th elements (60 + 65) / 2 = 62.5.' },
        { line: 10, text: 'np.std(marks) calculates population standard deviation using N in denominator.' },
        { line: 11, text: 'Passing ddof=1 applies Bessel’s correction (n - 1) for sample standard deviation.' },
        { line: 20, text: 'pd.Series.value_counts() computes discrete frequency counts sorted by score.' },
        { line: 21, text: 'Setting normalize=True yields relative frequencies summing to 1.0.' },
        { line: 22, text: '.cumsum() produces running cumulative frequencies ending at 10.' },
        { line: 27, text: 'plt.hist partitions the data into 5 equal-width intervals [45..55), [55..65), etc.' },
        { line: 36, text: 'axvline overlays vertical reference lines for Mean and Median to evaluate skewness visually.' },
      ],
      output: `Count: 10
Mean: 65.50
Median: 62.50
Population SD: 14.22
Sample SD: 14.99

Frequency Distribution Table:
    Frequency  Relative_Freq  Cum_Freq
45          1            0.1         1
50          1            0.1         2
55          1            0.1         3
60          2            0.2         5
65          1            0.1         6
70          1            0.1         7
75          1            0.1         8
80          1            0.1         9
95          1            0.1        10`,
    },
    {
      title: 'Quantifying Shape: Skewness and Excess Kurtosis with SciPy and Pandas',
      description:
        'Measure tail direction and tail weight on the Example 1 marks, contrasted with symmetric Class A.',
      language: 'python',
      code: `import numpy as np
import pandas as pd
from scipy import stats

# Same 10 marks as Example 1, plus the tight symmetric Class A
marks = np.array([45, 50, 55, 60, 60, 65, 70, 75, 80, 95], dtype=float)
class_a = np.array([45, 47, 49, 50, 50, 51, 53, 55], dtype=float)

# bias=False applies the sample correction (matches pandas .skew()/.kurt())
print(f"marks:   mean = {marks.mean():.1f}, median = {np.median(marks):.1f}")
print(f"marks:   skewness = {stats.skew(marks, bias=False):+.3f} (right tail)")
print(f"marks:   excess kurtosis = {stats.kurtosis(marks, bias=False):+.3f}")
print(f"pandas:  skew = {pd.Series(marks).skew():+.3f}, kurt = {pd.Series(marks).kurt():+.3f}")
print(f"Class A: skewness = {stats.skew(class_a, bias=False):+.3f} (symmetric)")
print(f"Class A: excess kurtosis = {stats.kurtosis(class_a, bias=False):+.3f}")`,
      lineExplanations: [
        { line: 6, text: 'Reuse the 10 marks from Example 1 so shape numbers connect to the earlier mean 65.5 and median 62.5.' },
        { line: 7, text: 'Class A from the hook is perfectly symmetric around 50 — the zero-skewness reference case.' },
        { line: 10, text: 'stats.skew with bias=False applies the Fisher–Pearson sample correction: +0.653 confirms the right tail.' },
        { line: 11, text: 'Excess kurtosis +0.235 means slightly heavier tails than a normal curve (which scores 0).' },
        { line: 12, text: 'Pandas .skew() and .kurt() use the same sample corrections, so they must agree with SciPy exactly.' },
        { line: 13, text: 'Symmetric data gives skewness +0.000; Class A excess kurtosis −0.052 is flatter than normal.' },
      ],
      output: `marks:   mean = 65.5, median = 62.5
marks:   skewness = +0.653 (right tail)
marks:   excess kurtosis = +0.235
pandas:  skew = +0.653, kurt = +0.235
Class A: skewness = +0.000 (symmetric)
Class A: excess kurtosis = -0.052`,
    },
    {
      title: 'Empirical Rule and z-Scores: Where Does the Top Mark Sit?',
      description:
        'Check the 68–95–99.7 rule on the observed marks, then standardise 95 into a z-score and normal percentile.',
      language: 'python',
      code: `import numpy as np
from scipy import stats

marks = np.array([45, 50, 55, 60, 60, 65, 70, 75, 80, 95], dtype=float)
mean, sd = marks.mean(), marks.std(ddof=1)   # 65.5, sample SD 14.99

# Empirical rule check on the observed sample
for k in (1, 2):
    inside = np.sum(np.abs(marks - mean) <= k * sd)
    print(f"within {k} SD: {inside}/10 = {inside / 10:.0%}")

# z-score: how many SDs above the mean is the top mark, 95?
z_top = (95 - mean) / sd
print(f"z(95) = {z_top:+.2f} -> normal percentile {stats.norm.cdf(z_top):.1%}")

# Theoretical normal areas behind the 68-95-99.7 rule
for k in (1, 2, 3):
    area = stats.norm.cdf(k) - stats.norm.cdf(-k)
    print(f"P(|Z| <= {k}) = {area:.2%}")`,
      lineExplanations: [
        { line: 5, text: 'Sample mean 65.5 and sample SD 14.99 (ddof=1) — the same figures Example 1 printed.' },
        { line: 8, text: 'Count marks within k SDs of the mean: 7/10 within 1 SD, all 10 within 2 SDs.' },
        { line: 12, text: 'z = (95 − 65.5)/14.99 = +1.97: the top mark sits almost 2 SDs above the mean.' },
        { line: 13, text: 'stats.norm.cdf converts z to a normal percentile: +1.97 is about the 97.5th percentile.' },
        { line: 16, text: 'Theoretical normal areas 68.27%, 95.45%, 99.73% — the empirical rule, computed exactly.' },
      ],
      output: `within 1 SD: 7/10 = 70%
within 2 SD: 10/10 = 100%
z(95) = +1.97 -> normal percentile 97.5%
P(|Z| <= 1) = 68.27%
P(|Z| <= 2) = 95.45%
P(|Z| <= 3) = 99.73%`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Assuming every symmetric distribution is a Normal (Gaussian) distribution.',
      why: 'Symmetry merely means both sides of the center mirror each other. A Uniform distribution, a Bimodal double-dome, or a Laplace tent are all perfectly symmetric, but none of them are Normal bell curves.',
      correction:
        'Verify bell-shape, asymptotic tails, and the 68-95-99.7 rule before asserting normality. Never equate symmetry with normality.',
    },
    {
      mistake: 'Believing every real-world dataset must follow a normal distribution.',
      why: 'Countless foundational phenomena are inherently non-normal: wealth and incomes are Pareto/right-skewed, wait times are Exponential, dice rolls are Uniform, and machine failures follow Weibull.',
      correction:
        'Always plot the empirical distribution first. Do not force normal assumptions onto skewed or bounded processes.',
    },
    {
      mistake: 'Confusing a Histogram with a Bar Chart.',
      why: 'A bar chart displays discrete, separate categories with spaces between bars. A histogram displays continuous numerical intervals where adjacent bars touch.',
      correction:
        'Use histograms for continuous numerical variables (marks, latency, weights). Use bar charts for categorical groupings (departments, operating systems).',
    },
    {
      mistake: 'Assuming that positive skew means "most values are high".',
      why: 'Positive skewness describes where the elongated tail points—to the positive (right) side. The bulk of observations actually bunch together at low values.',
      correction:
        'Remember: Skewness names the tail, not the peak! Right-skewed = long right tail, most data on the left.',
    },
    {
      mistake: 'Assuming two peaks in a histogram prove the existence of exactly two populations.',
      why: 'Random sampling noise, inappropriate bin widths, or non-linear measurement scales can create artifactual twin peaks. Even if real, it is a hypothesis requiring independent verification.',
      correction:
        'Treat bimodal peaks as an invitation to investigate sub-groups (e.g., color-code by section or department). Do not claim proof from a histogram alone.',
    },
    {
      mistake: 'Believing that changing the number of histogram bins alters the underlying data.',
      why: 'Binning is purely a visual rendering choice. The original observations in memory remain 100% identical regardless of whether you choose 3 bins or 30 bins.',
      correction:
        'Experiment with multiple bin counts (Sturges’ rule, Freedman-Diaconis) to ensure visual patterns are robust and not binning artifacts.',
    },
    {
      mistake: 'Believing that every extreme outlier must be deleted from the dataset.',
      why: 'Outliers frequently represent genuine, high-value real-world events (e.g., a billion-dollar startup acquisition, a flash crash, a record storm). Deleting them creates false confidence.',
      correction:
        'Distinguish data-entry errors (e.g., age = 999) from genuine extreme events. Never delete genuine observations without rigorous business justification.',
    },
    {
      mistake: 'Assuming Mean and Median must be exactly identical in an approximately symmetric sample.',
      why: 'Real-world empirical data contains natural sampling fluctuations. A sample mean of 50.2 and median of 50.0 is thoroughly consistent with symmetry.',
      correction:
        'Expect minor empirical differences in sample estimates. Exact mathematical equality holds only for idealized theoretical models.',
    },
    {
      mistake: 'Confusing a long tail with measurement error.',
      why: 'Processes governed by multiplicative growth or queuing dynamics (e.g., website load times, hospital recovery stays) naturally generate asymptotic long tails.',
      correction:
        'Recognize heavy-tailed phenomena. Model them with log-transforms or Pareto models rather than misdiagnosing them as sensor defects.',
    },
    {
      mistake: 'Assuming that identical means imply identical distributions.',
      why: 'Class A [45..55] and Class B [10..90] both have Mean = 50, but Class A is tight and predictable while Class B has huge polarization.',
      correction:
        'Always report Center alongside Spread and Shape. An average by itself tells you nothing about consistency.',
    },
    {
      mistake: 'Treating a histogram as proof of cause and effect (causation).',
      why: 'Histograms describe empirical frequencies. They display what happened, but cannot explain why it happened or what variable caused the distribution.',
      correction:
        'Maintain the scientific distinction: distributions provide exploratory evidence, not causal mechanisms.',
    },
    {
      mistake: 'Using unequal bin widths without frequency density scaling.',
      why: 'If bin widths vary but rectangle heights still show raw frequencies, wider bins appear visually exaggerated because the human eye perceives area as magnitude.',
      correction:
        'When bin widths vary, plot Density (Frequency / Width) on the vertical axis so that rectangle area remains strictly proportional to frequency.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'How do I choose the best measure of center for a distribution?',
      context: 'You are analyzing salary benchmarks, server latency, or student exam marks.',
      reasoning:
        'First plot the histogram. If the distribution is roughly symmetric without long tails, use the Mean (it utilizes every data point). If the distribution is skewed or has extreme upper outliers, use the Median (it resists extreme distortion). If the data is categorical or multi-modal, inspect the Mode.',
      ruleOfThumb: 'Symmetric → Mean. Skewed or Outliers → Median. Discrete peaks → Mode.',
    },
    {
      question: 'How do I distinguish an outlier from a heavy-tailed distribution?',
      context: 'A few observations sit far to the right of the bulk of the data.',
      reasoning:
        'Look at the spacing between points. If there is a massive empty void followed by an isolated single point (e.g., 10, 11, 12, 13, 14, 100), it behaves as an isolated outlier. If there is a smooth, continuous taper of progressively rarer values (e.g., 10, 12, 15, 20, 28, 42, 65, 105), it is a long tail.',
      ruleOfThumb: 'Isolated gap → Outlier candidate. Smooth continuous decay → Heavy tail.',
    },
    {
      question: 'How many bins should I use when building a histogram?',
      context: 'Too few bins hides detail (undersmoothing); too many bins creates noisy spikes (oversmoothing).',
      reasoning:
        'Start with Sturges’ rule: k = 1 + log2(n). For n=100, k ≈ 8 bins. For n=1000, k ≈ 11 bins. Then interactively vary the bin count between 5 and 15 to ensure peaks and skewness remain consistent.',
      ruleOfThumb: 'Use Sturges’ rule as a baseline, then verify that key features persist across neighboring bin widths.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'What does a statistical distribution fundamentally describe?',
      options: [
        'Only the arithmetic average of a collection of numbers.',
        'How values of a variable are arranged across possible ranges and how frequently they occur.',
        'The proof of cause and effect between two unrelated variables.',
        'The method by which software packages store floating-point numbers in memory.',
      ],
      correctIndex: 1,
      explanation:
        'A distribution provides the complete map of how observations are spread across intervals and their associated frequencies or probabilities.',
    },
    {
      id: 'q2',
      question: 'In the dataset [60, 70, 70, 80, 80, 80, 90], what is the frequency of 80?',
      options: ['1', '2', '3', '7'],
      correctIndex: 2,
      explanation:
        'Frequency is the raw count of occurrences. The number 80 appears exactly 3 times in the dataset.',
    },
    {
      id: 'q3',
      question: 'In the dataset [60, 70, 70, 80, 80, 80, 90], what is the relative frequency of 80?',
      options: ['3 / 7 (approx. 42.86%)', '3 / 80 (approx. 3.75%)', '80 / 7 (approx. 11.43)', '3 / 4 (75%)'],
      correctIndex: 0,
      explanation:
        'Relative frequency = Frequency / Total Count = 3 / 7 ≈ 0.4286 (42.86%).',
    },
    {
      id: 'q4',
      question: 'Which tail is elongated in a positively skewed (right-skewed) distribution?',
      options: [
        'The left tail toward smaller values.',
        'The right tail toward larger values.',
        'Both tails are completely identical.',
        'A positively skewed distribution has no tails.',
      ],
      correctIndex: 1,
      explanation:
        'Skewness is named after the direction of the elongated tail. Positive skew has a long tail stretching to the right (larger values).',
    },
    {
      id: 'q5',
      question: 'How does a histogram differ structurally from a categorical bar chart?',
      options: [
        'Histograms use round circles while bar charts use rectangles.',
        'Histograms group continuous numerical intervals with touching bars; bar charts compare discrete categories with spaces.',
        'Histograms can only be drawn using Python, while bar charts must be drawn in Excel.',
        'There is no structural difference; the two names are interchangeable synonyms.',
      ],
      correctIndex: 1,
      explanation:
        'Histograms plot continuous numerical intervals where adjacent bars touch. Bar charts compare discrete separate categories with gaps between bars.',
    },
    {
      id: 'q6',
      question: 'What does a "bimodal" distribution indicate?',
      options: [
        'The dataset contains exactly two numbers in total.',
        'The distribution exhibits two prominent, distinct peaks or local maxima.',
        'The mean is strictly twice the size of the median.',
        'The dataset has a standard deviation of 2.0.',
      ],
      correctIndex: 1,
      explanation:
        'Bimodal means the distribution has two prominent peaks, which often suggests the mixture of two sub-groups.',
    },
    {
      id: 'q7',
      question: 'What does Standard Deviation measure in a distribution?',
      options: [
        'The exact middle observation in the sorted dataset.',
        'The typical dispersion or spread of observations around the mean in original measurement units.',
        'The percentage of observations that were recorded with sensor errors.',
        'The difference between the maximum observation and zero.',
      ],
      correctIndex: 1,
      explanation:
        'Standard deviation measures the characteristic scale of variation around the center, expressed in the original unit of measurement.',
    },
    {
      id: 'q8',
      question: 'Does altering the number of histogram bins change the raw data points in memory?',
      options: [
        'Yes, it permanently deletes observations that fall outside the new bins.',
        'No, binning is purely a visual rendering choice; the raw data points remain completely unchanged.',
        'Yes, but only if the bin count is an odd number.',
        'Yes, it rounds every raw number to the bin center.',
      ],
      correctIndex: 1,
      explanation:
        'Binning only groups data for display. The underlying raw observations are never altered by changing the histogram bin count.',
    },
    {
      id: 'q9',
      question: 'Is every symmetric distribution a Normal (Gaussian) distribution?',
      options: [
        'Yes, symmetry is the only requirement for normality.',
        'No, a distribution can be symmetric without being normal (e.g., Uniform, Bimodal, or Laplace).',
        'Yes, provided its sample size is greater than 30.',
        'Yes, as long as the mean is greater than zero.',
      ],
      correctIndex: 1,
      explanation:
        'Symmetry simply means both sides mirror each other. A Uniform distribution or a twin-peak bimodal curve are symmetric, but neither is Normal.',
    },
    {
      id: 'q10',
      question: 'What does Cumulative Frequency represent for a given value threshold X?',
      options: [
        'The difference between the highest value and threshold X.',
        'The total count of observations that fall at or below threshold X.',
        'The sum of all values divided by threshold X.',
        'The product of the mean and threshold X.',
      ],
      correctIndex: 1,
      explanation:
        'Cumulative frequency counts how many observations fall at or below threshold X, forming a non-decreasing step curve.',
    },
    {
      id: 'q11',
      question: 'According to the 68–95–99.7 Empirical Rule, approximately what proportion of a Normal distribution falls within ±2 standard deviations of the mean?',
      options: ['50.0%', '68.3%', '95.4%', '99.7%'],
      correctIndex: 2,
      explanation:
        'In an idealized normal distribution, approximately 68% falls within ±1 SD, 95% falls within ±2 SDs, and 99.7% falls within ±3 SDs.',
    },
    {
      id: 'q12',
      question: 'Do two peaks in an empirical histogram automatically prove the existence of two distinct sub-populations?',
      options: [
        'Yes, two peaks are definitive mathematical proof of two populations.',
        'No, two peaks formulate a plausible hypothesis, but random sampling noise or binning artifacts could also create twin peaks.',
        'Yes, but only if both peaks have exactly the same height.',
        'No, because histograms can never show more than one peak.',
      ],
      correctIndex: 1,
      explanation:
        'Twin peaks suggest a hypothesis of mixed sub-groups, but do not constitute definitive proof without independent demographic or domain validation.',
    },
  ],
  summary: {
    takeaways: [
      'A distribution shows how values are arranged and how frequently they occur across their range.',
      'A distribution is diagnosed across 4 pillars: Center, Spread, Shape, and Unusual Values.',
      'Frequency is the raw count; Relative Frequency is the proportion (f_i / n), summing to 1.0 (100%).',
      'Histograms plot continuous numerical intervals with touching bars; Bar Charts compare separate categories.',
      'Changing histogram bin width alters visible patterns without changing the raw data points.',
      'Symmetry, Skewness (right or left tail), and Modality (unimodal, bimodal) define the distribution geometry.',
      'Same center does NOT imply same spread: identical means can conceal radically different consistency.',
      'An outlier is an individual anomalous observation; a long tail is an overarching structural property.',
      'Empirical distributions reflect observed samples; theoretical distributions are idealized mathematical models.',
      'The Normal Distribution is bell-shaped and symmetric with unit area; follows the 68–95–99.7 empirical rule.',
      'Cumulative frequency counts observations at or below threshold X, producing an ogive curve ending at n.',
      '"The average tells you where the center is. The distribution reveals what happens around that center."',
    ],
    nextUpText: '3.3 Data Visualization Using Matplotlib & Seaborn — Create, customize, and communicate distribution plots programmatically.',
  },
  prevTopic: {
    slug: 'descriptive-statistics',
    title: '3.1 Descriptive Statistics',
  },
  nextTopic: {
    slug: 'data-visualization-and-chart-selection',
    title: '3.3 Data Visualization & Chart Selection',
  },
};
