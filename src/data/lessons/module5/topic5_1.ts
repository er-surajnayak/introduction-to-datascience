import { LessonContent } from '@/types/lesson';

export const topic5_1: LessonContent = {
  id: 'm5-t1',
  topicNumber: '5.1',
  slug: 'linear-regression-theory-and-loss',
  moduleId: 'module-5',
  title: 'Linear Regression Theory & Loss',
  subtitle: 'One straight line, chosen by squared error: OLS, the loss bowl, gradient descent, and honest metrics',
  estimatedMinutes: 45,
  difficulty: 'Advanced',
  tags: [
    'Linear Regression',
    'Ordinary Least Squares',
    'OLS',
    'Residuals',
    'SSE',
    'MSE',
    'RMSE',
    'MAE',
    'R-Squared',
    'Loss Function',
    'Convexity',
    'Gradient Descent',
    'Learning Rate',
    'Extrapolation',
    'scikit-learn LinearRegression',
  ],
  objectives: [
    'Read y = β0 + β1x + ε term by term; separate prediction ŷ, residual e, and noise ε.',
    'Derive OLS: slope = Cov(x, y)/Var(x), intercept = ȳ − β1x̄; line passes through (x̄, ȳ).',
    'Score a line with SSE, MSE, RMSE, MAE, and R²; state each unit and what it rewards.',
    'Explain the convex loss bowl: one global minimum, gradient zero exactly at OLS.',
    'Run gradient descent by hand: update rule, learning-rate choice, divergence risk.',
    'Guard the edges: slope units vs correlation, extrapolation, outlier pull, assumptions preview.',
  ],
  hook: {
    title: 'Five Students, One Question: What Does One More Hour Buy?',
    story: 'Five students studied 1, 2, 3, 4, 5 hours and scored 52, 55, 61, 64, 70 marks. A teacher wants one rule: expected marks for any study time, and the value of one extra hour. Linear regression answers with a single line — ŷ = 46.9 + 4.5x — chosen not by eye, but as the line whose squared misses are smallest possible.',
    analogy: 'Fitting the line is pitching a tent over five pegs: every peg pulls the canvas toward itself, and a far peg pulls hardest because its rope is squared. OLS is the exact spot where all pulls balance.',
    realWorldImpact: 'This one-line model is the workhorse behind price vs area, dose vs response, ad spend vs sales — and the foundation every later model in this module generalises.',
  },
  coreConcept: {
    headline: 'OLS Picks the Line That Minimises Squared Residuals — Nothing More, Nothing Less',
    explanation: 'Assume marks = intercept + slope × hours + noise. For any candidate line, each residual e = y − ŷ measures a miss. Squaring makes misses positive and punishes big misses disproportionately. Summing gives SSE, a convex bowl over (β0, β1) with one bottom. OLS is that bottom, found in closed form; gradient descent walks downhill to the same place.',
    keyPillars: [
      {
        title: '1. Model, Prediction, Residual',
        description: 'y = β0 + β1x + ε is the claim about the world; ŷ = β0 + β1x is the usable prediction; e = y − ŷ is what the line missed. ε is unknowable noise, e is its observable estimate.',
      },
      {
        title: '2. Closed Form From Covariance',
        description: 'β1 = Cov(x, y)/Var(x) = 45/10 = 4.5 marks per hour. β0 = ȳ − β1x̄ = 60.4 − 13.5 = 46.9. The line always passes through the means point (3, 60.4).',
      },
      {
        title: '3. Squared Loss, Convex Bowl',
        description: 'SSE(β0, β1) is quadratic and convex: one global minimum, no local traps. Gradient = 0 there, which is exactly where the OLS formulas come from.',
      },
      {
        title: '4. Metrics Answer Different Questions',
        description: 'MSE/RMSE/MAE measure miss size (RMSE/MAE in marks, MSE in marks²). R² = 0.987 measures variance explained vs predicting the mean. None of them proves causation or safety outside the data.',
      },
    ],
  },
  interactiveType: 'regression-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: From Residuals to the Bottom of the Bowl',
    deepDive: '1. The model: a line plus noise.\n• Claim: y = β0 + β1x + ε, with E[ε | x] = 0\n• β0: predicted y at x = 0 (here 46.9 marks — already outside observed hours 1–5)\n• β1: change in ŷ per +1 unit of x, in y-units per x-unit (marks per hour)\n• ŷ = β0 + β1x is the prediction; residual e = y − ŷ is the observed miss\n\n2. Worked example: hours [1, 2, 3, 4, 5], marks [52, 55, 61, 64, 70].\n• Means: x̄ = 3 hours, ȳ = 60.4 marks\n• Σ(x − x̄)(y − ȳ) = 45; Σ(x − x̄)² = 10\n• Slope: β1 = 45/10 = 4.5 marks/hour; intercept: β0 = 60.4 − 4.5 × 3 = 46.9\n• Predictions ŷ: [51.4, 55.9, 60.4, 64.9, 69.4]; residuals e: [+0.6, −0.9, +0.6, −0.9, +0.6]\n• Residuals sum to 0 — always true for OLS with an intercept\n\n3. Loss: square, then sum.\n• SSE = Σe² = 0.36 + 0.81 + 0.36 + 0.81 + 0.36 = 2.70\n• MSE = SSE/n = 0.54 marks²; RMSE = √MSE = 0.735 marks; MAE = mean|e| = 0.72 marks\n• Squaring: sign disappears, a miss of 2 costs 4× a miss of 1\n• R² = 1 − SSE/SST, SST = Σ(y − ȳ)² = 205.2 → R² = 1 − 2.70/205.2 = 0.9868\n\n4. Why OLS is optimal: the bowl has one bottom.\n• SSE(β0, β1) is a convex quadratic — every slice is a parabola opening upward\n• Setting ∂SSE/∂β0 = 0 and ∂SSE/∂β1 = 0 gives the two OLS formulas above\n• Slice through the means: SSE(β1) = 2.70 + 10(β1 − 4.5)², minimum exactly at β1 = 4.5\n• Gradient sign tells direction: left of 4.5 slope should rise, right of 4.5 it should fall\n\n5. Gradient descent: walking to the same bottom.\n• Gradients of MSE: ∂MSE/∂β0 = −2·mean(e), ∂MSE/∂β1 = −2·mean(e·x), e = y − ŷ\n• Update: β ← β − lr × gradient, i.e. β0 += lr·2·mean(e), β1 += lr·2·mean(e·x)\n• From (0, 0) with lr = 0.05, 500 steps land at β0 = 46.8916, β1 = 4.5023, MSE = 0.5400\n• lr too large overshoots: on this raw scale lr = 0.1 diverges — feature scaling fixes it later\n\n6. Slope is not correlation.\n• r = +0.993 is dimensionless, bounded in [−1, +1]: tightness only\n• β1 = r × (s_y/s_x) = 4.5 carries units: marks per hour\n• Hours → minutes: slope becomes 4.5/60 = 0.075 marks/minute; r and predictions unchanged\n• Same relationship, different slope number — never compare slopes across unit choices\n\n7. Edges and assumptions (preview — diagnostics come later).\n• Extrapolation: x = 10 → ŷ = 91.9, x = 12 → ŷ = 100.9 marks, impossible. Trust the line near x ∈ [1, 5]\n• Outlier pull: last mark 70 → 95 refits to β0 = 36.9, β1 = 9.5 — squared loss chases big misses\n• Assumptions: linearity, independent errors, constant error variance, roughly normal residuals for inference\n• A high R² checks none of these; residual plots do (Topic 5.3)\n\nData → candidate line → residuals e = y − ŷ → square and sum (SSE) → minimise (OLS formula or gradient descent) → score (RMSE, MAE, R²) → predict inside the observed range',
    bulletPoints: [
      'Model vs fit: y = β0 + β1x + ε claims structure; ŷ = β0 + β1x predicts; e = y − ŷ is the miss you can see.',
      'OLS: β1 = Cov(x, y)/Var(x) = 4.5, β0 = ȳ − β1x̄ = 46.9; line passes through (x̄, ȳ) = (3, 60.4), residuals sum to 0.',
      'Loss: SSE = 2.70, MSE = 0.54 marks², RMSE = 0.735 marks, MAE = 0.72 marks. Squaring punishes big misses quadratically.',
      'R² = 1 − SSE/SST = 0.9868: 98.7% of marks variance explained vs the mean-only baseline ŷ = 60.4.',
      'Convexity: SSE is one bowl, one global minimum; gradient = 0 at OLS; gradient descent converges there if lr is sane.',
      'Units: slope 4.5 marks/hour = 0.075 marks/minute; r = 0.993 unchanged. Slope carries units, correlation does not.',
      'Edges: extrapolation past x = 5 invents marks above 100; one outlier (70 → 95) doubles the slope to 9.5.',
    ],
    equations: [
      'y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i, \\qquad \\hat{y}_i = \\beta_0 + \\beta_1 x_i, \\qquad e_i = y_i - \\hat{y}_i',
      '\\text{SSE}(\\beta_0, \\beta_1) = \\sum_{i=1}^n e_i^2 = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2',
      '\\beta_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = \\frac{\\text{Cov}(x, y)}{\\text{Var}(x)}, \\qquad \\beta_0 = \\bar{y} - \\beta_1 \\bar{x}',
      '\\text{MSE} = \\frac{\\text{SSE}}{n}, \\qquad \\text{RMSE} = \\sqrt{\\text{MSE}}, \\qquad \\text{MAE} = \\frac{1}{n}\\sum |e_i|',
      'R^2 = 1 - \\frac{\\text{SSE}}{\\text{SST}}, \\qquad \\text{SST} = \\sum (y_i - \\bar{y})^2',
      '\\beta_0 \\leftarrow \\beta_0 + \\eta \\cdot 2\\,\\overline{e}, \\qquad \\beta_1 \\leftarrow \\beta_1 + \\eta \\cdot 2\\,\\overline{e \\cdot x} \\qquad (\\eta = \\text{learning rate})',
      '\\beta_1 = r \\, \\frac{s_y}{s_x}',
    ],
  },
  codeExamples: [
    {
      title: 'NumPy OLS From Scratch: Slope, Intercept, Residuals, and Every Metric',
      description: 'The closed-form OLS formulas on hours vs marks — no library model, just covariance over variance.',
      language: 'python',
      code: `import numpy as np

x = np.array([1, 2, 3, 4, 5], dtype=float)        # study hours
y = np.array([52, 55, 61, 64, 70], dtype=float)   # marks

x_bar, y_bar = x.mean(), y.mean()                  # 3.0 hours, 60.4 marks
slope = np.sum((x - x_bar) * (y - y_bar)) / np.sum((x - x_bar) ** 2)
intercept = y_bar - slope * x_bar

predictions = intercept + slope * x                # y-hat for each student
residuals = y - predictions                        # e = y - y-hat
sse = np.sum(residuals ** 2)
mse = sse / len(x)
rmse = np.sqrt(mse)
mae = np.mean(np.abs(residuals))

print(f"intercept = {intercept:.1f}, slope = {slope:.1f}")
print("predictions =", np.round(predictions, 1))
print("residuals   =", np.round(residuals, 1))
print(f"SSE = {sse:.2f}  MSE = {mse:.2f}  RMSE = {rmse:.3f}  MAE = {mae:.2f}")`,
      lineExplanations: [
        { line: 3, text: 'Study hours x for the five students; observed range is 1–5, which later bounds safe prediction.' },
        { line: 6, text: 'Means x̄ = 3.0 and ȳ = 60.4 — the OLS line is guaranteed to pass through this point.' },
        { line: 7, text: 'Slope = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)² = 45/10 = 4.5, i.e. Cov(x, y)/Var(x) with the denominators cancelling.' },
        { line: 8, text: 'Intercept = ȳ − slope·x̄ = 60.4 − 13.5 = 46.9, forcing the line through (x̄, ȳ).' },
        { line: 10, text: 'Residuals e = y − ŷ: positive means the student beat the line, negative means the line over-promised.' },
        { line: 11, text: 'SSE squares each residual before summing, so a 0.9 miss costs 0.81 while a 0.6 miss costs only 0.36.' },
        { line: 14, text: 'MAE averages |e| instead — same misses, linear penalty, the metric squared loss does NOT optimise.' },
      ],
      output: `intercept = 46.9, slope = 4.5
predictions = [51.4 55.9 60.4 64.9 69.4]
residuals   = [ 0.6 -0.9  0.6 -0.9  0.6]
SSE = 2.70  MSE = 0.54  RMSE = 0.735  MAE = 0.72`,
    },
    {
      title: 'Gradient Descent: Walking Down the Loss Bowl to the Same Answer',
      description: 'Start at β0 = β1 = 0, step against the MSE gradient 500 times with lr = 0.05, land on OLS.',
      language: 'python',
      code: `import numpy as np

x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([52, 55, 61, 64, 70], dtype=float)

beta0, beta1 = 0.0, 0.0      # start at the flat zero line
lr = 0.05                    # learning rate (step size)

for step in range(500):
    error = (beta0 + beta1 * x) - y        # y-hat - y  (= -residual)
    beta0 -= lr * 2 * np.mean(error)       # step against dMSE/dbeta0
    beta1 -= lr * 2 * np.mean(error * x)   # step against dMSE/dbeta1

mse = np.mean((y - (beta0 + beta1 * x)) ** 2)
print(f"beta0 = {beta0:.4f}, beta1 = {beta1:.4f}, MSE = {mse:.4f}")`,
      lineExplanations: [
        { line: 6, text: 'Both parameters start at 0: the first prediction is 0 marks for everyone, MSE ≈ 3689.' },
        { line: 7, text: 'lr = 0.05 works on this raw scale; lr = 0.1 overshoots and diverges — step size must respect feature scale.' },
        { line: 10, text: 'error = ŷ − y is the negative residual, chosen so the update is the textbook β ← β − lr × gradient.' },
        { line: 11, text: 'Gradient of MSE w.r.t. β0 is 2·mean(ŷ − y); subtracting lr × gradient shifts the whole line toward the data.' },
        { line: 12, text: 'Gradient w.r.t. β1 weights each error by its x: far-right points rotate the line most.' },
        { line: 15, text: 'After 500 steps: β0 = 46.8916, β1 = 4.5023, MSE = 0.5400 — OLS (46.9, 4.5) reached by walking, not solving.' },
      ],
      output: `beta0 = 46.8916, beta1 = 4.5023, MSE = 0.5400`,
    },
    {
      title: 'scikit-learn LinearRegression, R² — and One Outlier Bending the Line',
      description: 'Same data through sklearn, then the last mark jumps 70 → 95: watch squared loss chase it.',
      language: 'python',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, mean_absolute_error

x = np.array([1, 2, 3, 4, 5], dtype=float).reshape(-1, 1)  # sklearn wants 2-D X
y = np.array([52, 55, 61, 64, 70], dtype=float)

model = LinearRegression().fit(x, y)
pred = model.predict(x)
print(f"intercept = {model.intercept_:.1f}, coef = {np.round(model.coef_, 1)}")
print(f"R2 = {model.score(x, y):.4f}, RMSE = {np.sqrt(mean_squared_error(y, pred)):.3f}")

y_out = np.array([52, 55, 61, 64, 95], dtype=float)   # one student: 70 -> 95
outlier = LinearRegression().fit(x, y_out)
pred_out = outlier.predict(x)
print(f"outlier: intercept = {outlier.intercept_:.1f}, coef = {np.round(outlier.coef_, 1)}")
print(f"outlier: MSE = {mean_squared_error(y_out, pred_out):.2f}, "
      f"MAE = {mean_absolute_error(y_out, pred_out):.2f}")`,
      lineExplanations: [
        { line: 5, text: 'reshape(-1, 1) makes X a 5×1 matrix — sklearn always expects rows = samples, columns = features.' },
        { line: 8, text: 'fit() solves OLS exactly (via SVD), so it must reproduce the NumPy answer: 46.9 and 4.5.' },
        { line: 11, text: 'score() returns R² = 0.9868; RMSE = 0.735 marks matches the from-scratch calculation.' },
        { line: 13, text: 'A single mark changes, 70 → 95. Nothing else moves — a clean outlier experiment.' },
        { line: 16, text: 'Slope more than doubles to 9.5 and intercept drops to 36.9: the line rotates up to chase the outlier.' },
        { line: 17, text: 'MSE explodes to 56.54 (≈105×) while MAE rises to 6.48 (9×) — squared penalties amplify big misses.' },
      ],
      output: `intercept = 46.9, coef = [4.5]
R2 = 0.9868, RMSE = 0.735
outlier: intercept = 36.9, coef = [9.5]
outlier: MSE = 56.54, MAE = 6.48`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Reading the intercept 46.9 as "marks with zero study" and reporting it as a finding.',
      why: 'x = 0 is outside the observed 1–5 hours; the intercept is mostly a line-positioning constant.',
      correction: 'Interpret β0 literally only when x = 0 is inside (or near) the data and meaningful.',
    },
    {
      mistake: 'Comparing slopes across datasets with different units, e.g. 4.5 marks/hour vs 0.075 marks/minute, and calling one effect "bigger".',
      why: 'Slope carries units (β1 = r·s_y/s_x); rescaling x rescales β1, relationship untouched.',
      correction: 'Compare correlation r for tightness, or convert slopes to common units before comparing.',
    },
    {
      mistake: 'Extrapolating: predicting 91.9 marks at 10 hours and 100.9 at 12 hours from a 1–5 hour fit.',
      why: 'Linearity was only observed inside [1, 5]; real marks saturate at 100 and effort returns diminish.',
      correction: 'Predict inside the observed x-range; outside it, label the number a speculation, not a forecast.',
    },
    {
      mistake: 'Trusting OLS blindly when one point is extreme — the 95-mark student doubled the slope to 9.5.',
      why: 'Squared loss makes a miss of 25 cost 625, so the line rotates to appease the outlier.',
      correction: 'Check leverage/outliers, compare MAE vs RMSE, consider robust losses (Huber) when outliers are real.',
    },
    {
      mistake: 'Reporting MSE = 0.54 as if it were in marks and calling the model "off by half a mark".',
      why: 'MSE is in squared units (marks²); only its root is comparable to y.',
      correction: 'Report RMSE = 0.735 or MAE = 0.72 marks for human interpretation; keep MSE for optimisation.',
    },
    {
      mistake: 'Claiming R² = 0.987 proves studying causes marks, or that the model is "98.7% accurate".',
      why: 'R² is in-sample variance explained vs the mean baseline — no causation, no accuracy percentage.',
      correction: 'Say "98.7% of marks variance is explained in-sample"; causation needs design, accuracy needs held-out data.',
    },
    {
      mistake: 'Gradient descent with lr = 0.1 on raw hours/marks, then concluding "GD does not work here" as the loss explodes.',
      why: 'Step size must respect curvature and feature scale; 0.1 overshoots this bowl, 0.05 converges.',
      correction: 'Shrink lr or standardise features first; watch the loss curve — it should fall every step.',
      wrongCode: 'lr = 0.1   # diverges on this raw scale: MSE explodes',
      correctCode: 'lr = 0.05  # converges to beta0 = 46.8916, beta1 = 4.5023',
    },
    {
      mistake: 'Fitting without an intercept (through the origin) to "keep it simple", then wondering why residuals no longer sum to zero.',
      why: 'Forcing β0 = 0 tilts the slope to compensate and breaks the through-the-means property.',
      correction: 'Keep the intercept unless theory truly demands y = 0 at x = 0; check residual mean after fitting.',
      wrongCode: 'LinearRegression(fit_intercept=False).fit(x, y)',
      correctCode: 'LinearRegression().fit(x, y)  # intercept fitted by default',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Before quoting a slope, what two things must travel with it?',
      context: 'A slide says "slope = 4.5" for hours vs marks; another team reports 0.075 for the same students.',
      reasoning: 'Both are correct — marks/hour vs marks/minute. A slope without units and x-range is uninterpretable and incomparable.',
      ruleOfThumb: 'Always quote slope as "y-units per x-unit, fitted on x ∈ [min, max]".',
    },
    {
      question: 'RMSE is far larger than MAE. What is the data trying to tell you?',
      context: 'Outlier fit: RMSE = √56.54 ≈ 7.52 vs MAE = 6.48; clean fit: 0.735 vs 0.72.',
      reasoning: 'Squaring amplifies the largest residuals, so a big RMSE–MAE gap fingerprints a few large misses, not uniform noise.',
      ruleOfThumb: 'RMSE ≈ MAE: even errors. RMSE ≫ MAE: hunt the outlier points.',
    },
    {
      question: 'Gradient descent loss went up after a step. Fix the model or the step?',
      context: 'MSE falls for 3 steps, then jumps 10× and keeps growing with lr = 0.1.',
      reasoning: 'The bowl is convex — downhill always exists. Rising loss means the step overshot the bottom: lr too large for this scale.',
      ruleOfThumb: 'Loss rising in GD = shrink lr (or scale features), never blame the convex bowl.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'For ŷ = 46.9 + 4.5x, a student with x = 4 hours scored y = 64. What is the residual e = y − ŷ?',
      options: [
        '+0.9',
        '−0.9',
        '64.9',
        '−64.9',
      ],
      correctIndex: 1,
      explanation: 'ŷ = 46.9 + 18 = 64.9, so e = 64 − 64.9 = −0.9: the line over-predicted this student.',
    },
    {
      id: 'q2',
      question: 'OLS slope is 4.5 when Σ(x−x̄)(y−ȳ) = 45 and Σ(x−x̄)² = 10. Which formula produced it?',
      options: [
        'β1 = Var(x)/Cov(x, y)',
        'β1 = Cov(x, y)/Var(x)',
        'β1 = ȳ/x̄',
        'β1 = r, the correlation',
      ],
      correctIndex: 1,
      explanation: 'β1 = Cov(x, y)/Var(x) = 45/10 = 4.5 marks per hour. Correlation r = 0.993 is dimensionless and different.',
    },
    {
      id: 'q3',
      question: 'Why does the OLS line always pass through (x̄, ȳ) = (3, 60.4)?',
      options: [
        'Because the middle student scored exactly 61.',
        'Because β0 = ȳ − β1x̄ by construction, so ŷ(x̄) = ȳ.',
        'Because R² is high.',
        'It does not; that is only true for the mean-only model.',
      ],
      correctIndex: 1,
      explanation: 'ŷ(x̄) = (ȳ − β1x̄) + β1x̄ = ȳ identically. Equivalently, residuals of an intercept model sum to zero.',
    },
    {
      id: 'q4',
      question: 'SSE = 2.70 with n = 5. What are MSE and RMSE?',
      options: [
        'MSE = 0.54, RMSE = 0.735',
        'MSE = 2.70, RMSE = 1.64',
        'MSE = 0.675, RMSE = 0.82',
        'MSE = 13.5, RMSE = 3.67',
      ],
      correctIndex: 0,
      explanation: 'MSE = SSE/n = 2.70/5 = 0.54 marks²; RMSE = √0.54 ≈ 0.735 marks, back in y-units.',
    },
    {
      id: 'q5',
      question: 'R² = 0.9868 for this fit. What is the correct reading?',
      options: [
        'The model is 98.68% accurate on future students.',
        'Studying causes 98.68% of marks.',
        'The line explains 98.68% of the in-sample variance of marks, vs predicting ȳ = 60.4 for everyone.',
        '98.68% of residuals are positive.',
      ],
      correctIndex: 2,
      explanation: 'R² = 1 − SSE/SST compares against the mean-only baseline, in-sample. No causation, no future accuracy.',
    },
    {
      id: 'q6',
      question: 'Study time is converted from hours to minutes. What happens to slope and correlation?',
      options: [
        'Slope stays 4.5; r becomes 0.075.',
        'Slope becomes 0.075 marks/minute; r stays 0.993.',
        'Both multiply by 60.',
        'Both stay exactly the same.',
      ],
      correctIndex: 1,
      explanation: 'β1 carries units: 4.5/60 = 0.075. Correlation is scale-free, so r and every prediction are unchanged.',
    },
    {
      id: 'q7',
      question: 'The loss bowl SSE(β0, β1) is convex. What does that guarantee?',
      options: [
        'The model assumptions hold.',
        'One global minimum and no local minima — gradient descent (with sane lr) and OLS find the same line.',
        'R² will be close to 1.',
        'Residuals are normally distributed.',
      ],
      correctIndex: 1,
      explanation: 'Convexity is about optimisation geometry only: a single bottom where the gradient vanishes. Assumptions are separate.',
    },
    {
      id: 'q8',
      question: 'Gradient descent from (0, 0) with lr = 0.05 reaches (46.8916, 4.5023) after 500 steps; lr = 0.1 diverges. Why?',
      options: [
        'lr = 0.1 changes the OLS solution.',
        'Steps with lr = 0.1 overshoot the bowl bottom on this raw scale, so errors grow instead of shrinking.',
        'Gradient descent only works when lr < 0.06 in general.',
        'The data has an outlier.',
      ],
      correctIndex: 1,
      explanation: 'Too-large steps bounce across the bowl with growing amplitude. The safe lr depends on feature scale/curvature.',
    },
    {
      id: 'q9',
      question: 'The last mark changes 70 → 95 and the refit slope jumps 4.5 → 9.5, MSE 0.54 → 56.54. What caused the jump?',
      options: [
        'scikit-learn refit with a different random seed.',
        'Squared loss: the outlier miss costs quadratically, so OLS rotates the line toward it.',
        'R² forced the slope up.',
        'The intercept was removed.',
      ],
      correctIndex: 1,
      explanation: 'OLS has no randomness here. A 25-mark miss dominates SSE, so minimising SSE means chasing that point.',
    },
    {
      id: 'q10',
      question: 'Predicting marks at x = 12 hours gives ŷ = 100.9. What is the core problem?',
      options: [
        'Arithmetic error: the line gives 90.9.',
        'Extrapolation: 12 is far outside the observed 1–5 hours, and marks cannot exceed 100.',
        'The intercept should be dropped for large x.',
        'R² is too high to trust.',
      ],
      correctIndex: 1,
      explanation: '46.9 + 4.5 × 12 = 100.9 is arithmetically right and scientifically meaningless — linearity was never observed there.',
    },
  ],
  summary: {
    takeaways: [
      'Model: y = β0 + β1x + ε; prediction ŷ = β0 + β1x; residual e = y − ŷ (sums to 0 with intercept).',
      'OLS: β1 = Cov(x, y)/Var(x) = 4.5 marks/hour, β0 = ȳ − β1x̄ = 46.9; line through (3, 60.4).',
      'Loss: SSE = 2.70, MSE = 0.54 marks², RMSE = 0.735 marks, MAE = 0.72 marks.',
      'R² = 1 − SSE/SST = 0.9868 vs the mean-only baseline — variance explained, not accuracy or causation.',
      'SSE is a convex bowl: one global minimum, gradient zero at OLS, no local traps.',
      'Gradient descent: β ← β − lr × gradient; lr = 0.05 converges to OLS, lr = 0.1 diverges on raw scale.',
      'Slope has units (4.5/hr = 0.075/min); correlation r = 0.993 does not. Never compare raw slopes across units.',
      'Edges: extrapolating past x = 5 invents >100 marks; one outlier (70 → 95) doubles the slope to 9.5.',
    ],
    nextUpText:
      '5.2 Multiple Linear Regression & Matrix Form — One predictor becomes many: the same squared-loss bowl in higher dimensions, solved with the normal equations β = (XᵀX)⁻¹Xᵀy, where each coefficient means "holding the others fixed" and multicollinearity starts to bite.',
  },
  prevTopic: {
    slug: '../module-4/autocorrelation-acf-pacf',
    title: '4.6 Autocorrelation & ACF/PACF Plots',
  },
  nextTopic: {
    slug: 'multiple-linear-regression',
    title: '5.2 Multiple Linear Regression & Matrix Form',
  },
};
