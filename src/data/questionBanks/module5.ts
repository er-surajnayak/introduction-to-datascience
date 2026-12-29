import { ModuleQuestionBank } from './module1';

/**
 * Unit 5 question bank — Topics 5.1-5.6, 36 questions:
 * per topic 3x Part A (3 marks) + 2x Part B (5 marks) + 1x Part C (14 marks).
 * Part A Q1-18, Part B Q1-12, Part C Q1-6, grouped by topic in order.
 * Numeric answers verified by running the lesson examples in Python
 * (scikit-learn 1.10); polynomial examples use a scaled pipeline
 * (PolynomialFeatures + StandardScaler + estimator) unless stated.
 */
export const module5QuestionBank: ModuleQuestionBank = {
  moduleId: 'module-5',
  moduleNumber: 5,
  title: 'Linear Regression and Model Building',
  unitName: 'Unit 5 — Linear Regression and Model Building',
  partAQuestions: [
    // Topic 5.1: Linear Regression Theory & Loss
    {
      id: 'm5-qa-1',
      questionNumber: 1,
      part: 'A',
      marks: 3,
      question: 'Define residual, SSE and MSE in simple linear regression.',
      topicTag: '5.1 Linear Regression Theory & Loss',
      modelAnswer: {
        keyPoints: [
          'Residual: e_i = y_i - ŷ_i, the signed vertical error of one prediction.',
          'SSE: sum of squared residuals, Σe_i² — the quantity OLS minimises.',
          'MSE: SSE/n, the average squared error; RMSE = √MSE returns error to y-units.',
        ],
      },
    },
    {
      id: 'm5-qa-2',
      questionNumber: 2,
      part: 'A',
      marks: 3,
      question: 'State the OLS formulas for slope and intercept in simple linear regression.',
      topicTag: '5.1 Linear Regression Theory & Loss',
      modelAnswer: {
        keyPoints: [
          'Slope: β1 = Cov(x, y) / Var(x) — covariance scaled by x-spread.',
          'Intercept: β0 = ȳ - β1·x̄, so the fitted line always passes through (x̄, ȳ).',
          'Units: β1 is in y-units per x-unit; β0 is predicted y when x = 0.',
        ],
      },
    },
    {
      id: 'm5-qa-3',
      questionNumber: 3,
      part: 'A',
      marks: 3,
      question: 'Why does squared loss react more strongly to outliers than absolute loss?',
      topicTag: '5.1 Linear Regression Theory & Loss',
      modelAnswer: {
        keyPoints: [
          'Squaring grows penalty quadratically: residual 25 costs 625, not 25.',
          'The line bends toward the outlier to shrink that one huge square.',
          'Example: changing one mark 70 → 95 moved slope 4.5 → 9.5 and MSE 0.54 → 56.54; MAE moved only 0.72 → 6.48.',
        ],
      },
    },
    // Topic 5.2: Multiple Linear Regression & Matrix Form
    {
      id: 'm5-qa-4',
      questionNumber: 4,
      part: 'A',
      marks: 3,
      question: 'What does a partial regression coefficient mean in multiple linear regression?',
      topicTag: '5.2 Multiple Linear Regression & Matrix Form',
      modelAnswer: {
        keyPoints: [
          'βj is the change in ŷ for a one-unit rise in xj with all other features held fixed.',
          'Example: β_hours = 4.5 means +1 study hour at the same number of practice tests predicts +4.5 marks.',
          'It is not the simple correlation of xj with y, because other features are controlled.',
        ],
      },
    },
    {
      id: 'm5-qa-5',
      questionNumber: 5,
      part: 'A',
      marks: 3,
      question: 'Write the normal equation for OLS and state the dimensions of every term.',
      topicTag: '5.2 Multiple Linear Regression & Matrix Form',
      modelAnswer: {
        keyPoints: [
          'β = (XᵀX)⁻¹Xᵀy, where X is the n×p design matrix including a column of ones.',
          'XᵀX is p×p, Xᵀy is p×1, so β is p×1: intercept plus one coefficient per feature.',
          'Requires XᵀX invertible — no feature an exact linear combination of others.',
        ],
      },
    },
    {
      id: 'm5-qa-6',
      questionNumber: 6,
      part: 'A',
      marks: 3,
      question: 'Define VIF. What value signals severe multicollinearity?',
      topicTag: '5.2 Multiple Linear Regression & Matrix Form',
      modelAnswer: {
        keyPoints: [
          'VIF_j = 1 / (1 - R_j²), where R_j² is from regressing feature j on all other features.',
          'VIF > 5 is concerning; VIF > 10 is severe — coefficients become unstable.',
          'Example: corr(hours, practice) = 0.971 gives VIF = 17.5, yet predictions can still be excellent.',
        ],
      },
    },
    // Topic 5.3: Feature Scaling & Standardization
    {
      id: 'm5-qa-7',
      questionNumber: 7,
      part: 'A',
      marks: 3,
      question: 'Distinguish StandardScaler, MinMaxScaler and RobustScaler.',
      topicTag: '5.3 Feature Scaling & Standardization',
      modelAnswer: {
        keyPoints: [
          'StandardScaler: z = (x - μ)/σ; mean 0, standard deviation 1; unbounded range.',
          'MinMaxScaler: (x - min)/(max - min); squashes training data into [0, 1].',
          'RobustScaler: (x - median)/IQR; resistant to outliers because median/IQR barely move.',
        ],
      },
    },
    {
      id: 'm5-qa-8',
      questionNumber: 8,
      part: 'A',
      marks: 3,
      question: 'Why must a scaler be fitted on training data only?',
      topicTag: '5.3 Feature Scaling & Standardization',
      modelAnswer: {
        keyPoints: [
          'Fitting on all data leaks test-set mean/range into training (data leakage).',
          'Validation scores become optimistic and do not reflect unseen data.',
          'Correct flow: fit on train, transform train and test with the train statistics.',
        ],
      },
    },
    {
      id: 'm5-qa-9',
      questionNumber: 9,
      part: 'A',
      marks: 3,
      question: 'Name two model types that need feature scaling and one that does not. Justify briefly.',
      topicTag: '5.3 Feature Scaling & Standardization',
      modelAnswer: {
        keyPoints: [
          'Needs scaling: KNN/SVM (distance dominated by large-unit features) and gradient-descent/regularised models (ill-conditioned loss bowl, penalty fairness).',
          'Does not need scaling: decision trees/random forests — splits only use order within one feature.',
          'Plain OLS predictions are also scale-invariant, but its coefficients change meaning with units.',
        ],
      },
    },
    // Topic 5.4: Model Training & Overfitting Checks
    {
      id: 'm5-qa-10',
      questionNumber: 10,
      part: 'A',
      marks: 3,
      question: 'State the bias-variance decomposition of expected squared test error and define each term.',
      topicTag: '5.4 Model Training & Overfitting Checks',
      modelAnswer: {
        keyPoints: [
          'E[(y - f̂(x))²] = Bias(f̂(x))² + Var(f̂(x)) + σ².',
          'Bias²: systematic error from a too-simple model (underfitting); Variance: sensitivity of f̂ to the particular training sample (overfitting).',
          'σ² is irreducible noise in y itself — no model, not even the true function, can go below it.',
        ],
      },
    },
    {
      id: 'm5-qa-11',
      questionNumber: 11,
      part: 'A',
      marks: 3,
      question: 'A scaled polynomial pipeline gives train/test RMSE: degree 1 = 1.801/1.859, degree 2 = 0.975/1.001, degree 9 = 0.869/1.963. Diagnose each degree and pick a model.',
      topicTag: '5.4 Model Training & Overfitting Checks',
      modelAnswer: {
        keyPoints: [
          'Degree 1 underfits (high bias): train and test error both high, gap only 0.058 — the model is too stiff for a curved signal.',
          'Degree 9 overfits (high variance): best train RMSE 0.869 but test RMSE 1.963, generalisation gap 1.093.',
          'Pick degree 2: lowest test RMSE 1.001 with a small gap (0.026) — the bias-variance sweet spot. Judge on test/CV error, never train error.',
        ],
      },
    },
    {
      id: 'm5-qa-12',
      questionNumber: 12,
      part: 'A',
      marks: 3,
      question: 'Write the Ridge (L2) objective. What happens as α increases, and why must features be scaled first?',
      topicTag: '5.4 Model Training & Overfitting Checks',
      modelAnswer: {
        keyPoints: [
          'Minimise Σ(y_i - ŷ_i)² + α·Σw_j²; the intercept is not penalised.',
          'Larger α shrinks weights smoothly toward zero: slightly more bias, much less variance. Example (degree 9): α = 0.1 gives test RMSE 1.026 with ||w|| = 5.33; α = 10 over-shrinks to ||w|| = 1.26 and test RMSE rises to 1.331.',
          'Scaling first makes the penalty fair — otherwise a feature measured in thousands is penalised differently from one measured in units.',
        ],
      },
    },
    // Topic 5.5: Prediction, Residuals & Interpretation
    {
      id: 'm5-qa-13',
      questionNumber: 13,
      part: 'A',
      marks: 3,
      question: 'In a residuals-vs-fitted plot, what do (a) a random band, (b) a U-shape and (c) a funnel shape indicate?',
      topicTag: '5.5 Prediction, Residuals & Interpretation',
      modelAnswer: {
        keyPoints: [
          '(a) Random band around zero with constant spread: healthy model — no leftover structure.',
          '(b) U-shape (curve): nonlinearity — the true relationship is curved; add x² or transform a variable.',
          '(c) Funnel (spread grows with ŷ): heteroscedasticity — constant-variance assumption violated; try log(y) or weighted least squares. Slopes stay unbiased but standard errors/p-values become unreliable.',
        ],
      },
    },
    {
      id: 'm5-qa-14',
      questionNumber: 14,
      part: 'A',
      marks: 3,
      question: 'Why does plain R² never decrease when features are added? Compute adjusted R² for R² = 0.90, n = 25 with p = 1 and with p = 10.',
      topicTag: '5.5 Prediction, Residuals & Interpretation',
      modelAnswer: {
        keyPoints: [
          'OLS can always set a new coefficient near zero, so training RSS can only fall or stay equal, and R² = 1 - RSS/TSS can only rise — even for pure-noise features.',
          'Adjusted R² = 1 - (1 - R²)(n - 1)/(n - p - 1) charges a degrees-of-freedom penalty per feature.',
          'p = 1: 1 - 0.10×24/23 = 0.8957. p = 10: 1 - 0.10×24/14 = 0.8286. Same R², but 9 extra features are heavily penalised.',
        ],
      },
    },
    {
      id: 'm5-qa-15',
      questionNumber: 15,
      part: 'A',
      marks: 3,
      question: 'Distinguish a confidence interval for E[Y|x] from a prediction interval for a new observation. Which is wider, and why?',
      topicTag: '5.5 Prediction, Residuals & Interpretation',
      modelAnswer: {
        keyPoints: [
          'Confidence interval bounds the mean response E[Y|x] — uncertainty about where the regression line itself lies.',
          'Prediction interval bounds one future y value at that x — line uncertainty plus the noise of that individual point.',
          'Prediction interval is always wider because it adds the irreducible error variance σ²; quote it when promising a range for one customer/house/student.',
        ],
      },
    },
    // Topic 5.6: Introduction to Scikit-Learn Estimators
    {
      id: 'm5-qa-16',
      questionNumber: 16,
      part: 'A',
      marks: 3,
      question: 'State the scikit-learn estimator lifecycle, the shape contract for X and y, and the trailing-underscore convention.',
      topicTag: '5.6 Introduction to Scikit-Learn Estimators',
      modelAnswer: {
        keyPoints: [
          'Lifecycle: import → instantiate with hyperparameters → fit(X_train, y_train) → predict(X_test) / score(X_test, y_test).',
          'X must be 2D, shape (n_samples, n_features) — use df[[col]] or reshape(-1, 1); y is 1D, shape (n_samples,). A 1D X raises ValueError.',
          'Hyperparameters set in __init__ have no underscore (alpha=1.0); attributes learned in fit end with one (coef_, intercept_, mean_, best_params_) and do not exist before fitting.',
        ],
      },
    },
    {
      id: 'm5-qa-17',
      questionNumber: 17,
      part: 'A',
      marks: 3,
      question: 'What do ColumnTransformer and Pipeline each do, and how do they prevent data leakage? Why set handle_unknown="ignore" on OneHotEncoder?',
      topicTag: '5.6 Introduction to Scikit-Learn Estimators',
      modelAnswer: {
        keyPoints: [
          'ColumnTransformer routes column subsets to different transformers in parallel (e.g. numeric → impute + scale, categorical → one-hot) and concatenates the results.',
          'Pipeline chains preprocessing + estimator into one object, so fit learns imputer/scaler statistics on training data only and every CV fold, test set and production call reuses exactly those statistics — no leakage, no fit_transform on test.',
          'handle_unknown="ignore" makes an unseen category at test/production time an all-zero one-hot row instead of crashing with ValueError.',
        ],
      },
    },
    {
      id: 'm5-qa-18',
      questionNumber: 18,
      part: 'A',
      marks: 3,
      question: 'In GridSearchCV over make_pipeline(PolynomialFeatures(), StandardScaler(), Ridge()), how are hyperparameters named, and how do you read best_score_ when scoring="neg_root_mean_squared_error"? What should you save with joblib?',
      topicTag: '5.6 Introduction to Scikit-Learn Estimators',
      modelAnswer: {
        keyPoints: [
          'Nested names use double underscore step__parameter: polynomialfeatures__degree, ridge__alpha (make_pipeline auto-names steps in lowercase).',
          'Scikit-learn always maximises scores, so errors are negated: best_score_ = -0.906 means best CV RMSE = 0.906 (negate to recover it).',
          'Save the entire fitted Pipeline (grid.best_estimator_) with joblib.dump, never the bare model — production needs the identical fitted preprocessing.',
        ],
      },
    },
  ],
  partBQuestions: [
    // Topic 5.1
    {
      id: 'm5-qb-1',
      questionNumber: 1,
      part: 'B',
      marks: 5,
      question: 'Study hours x = [1,2,3,4,5], marks y = [52,55,61,64,70]. Fit OLS by formula and compute SSE, MSE and RMSE.',
      topicTag: '5.1 Linear Regression Theory & Loss',
      modelAnswer: {
        shortSummary: 'β1 = 4.5, β0 = 46.9; SSE = 2.70, MSE = 0.54, RMSE ≈ 0.735 marks.',
        keyPoints: [
          'x̄ = 3, ȳ = 60.4; Cov(x,y)/Var(x) = 9/2 = 4.5 marks per hour.',
          'β0 = 60.4 - 4.5×3 = 46.9, so ŷ = 46.9 + 4.5x.',
          'Predictions [51.4, 55.9, 60.4, 64.9, 69.4]; residuals [0.6, -0.9, 0.6, -0.9, 0.6].',
          'SSE = 0.36+0.81+0.36+0.81+0.36 = 2.70; MSE = 2.70/5 = 0.54; RMSE = √0.54 ≈ 0.735.',
        ],
      },
    },
    {
      id: 'm5-qb-2',
      questionNumber: 2,
      part: 'B',
      marks: 5,
      question: 'Explain gradient descent for linear regression: update rule, role of learning rate, and why the loss bowl guarantees a global minimum.',
      topicTag: '5.1 Linear Regression Theory & Loss',
      modelAnswer: {
        keyPoints: [
          'Gradients of MSE: ∂L/∂β0 = -2·mean(e), ∂L/∂β1 = -2·mean(e·x), e = y - ŷ.',
          'Update: β ← β - η·gradient, repeated until change is tiny.',
          'η too small: slow crawl; η too large: overshoot/divergence (η = 0.1 diverges on raw hours data; η = 0.05 converges to β0 = 46.89, β1 = 4.50 in 500 steps).',
          'MSE is convex (a bowl) in β, so any downhill path reaches the single global minimum — the OLS solution.',
        ],
      },
    },
    // Topic 5.2
    {
      id: 'm5-qb-3',
      questionNumber: 3,
      part: 'B',
      marks: 5,
      question: 'For marks ~ hours + practice tests, fitted β = [46.909, 4.500, 0.705], R² = 0.9975. Interpret every coefficient and R². Predict marks for 5 hours and 3 practice tests.',
      topicTag: '5.2 Multiple Linear Regression & Matrix Form',
      modelAnswer: {
        shortSummary: 'Prediction at (5, 3) is 71.52 marks.',
        keyPoints: [
          'Intercept 46.909: predicted marks at 0 hours and 0 practice tests (baseline, mild extrapolation).',
          'β_hours = 4.5: +1 hour at fixed practice tests → +4.5 marks.',
          'β_practice = 0.705: +1 practice test at fixed hours → +0.705 marks.',
          'R² = 0.9975: model explains 99.75% of marks variance in-sample.',
          'ŷ = 46.909 + 4.5×5 + 0.705×3 = 71.52 marks.',
        ],
      },
    },
    {
      id: 'm5-qb-4',
      questionNumber: 4,
      part: 'B',
      marks: 5,
      question: 'Two features correlate at r = 0.971. Compute VIF, explain the effect on coefficients vs predictions, and suggest two remedies.',
      topicTag: '5.2 Multiple Linear Regression & Matrix Form',
      modelAnswer: {
        shortSummary: 'VIF = 17.5, severe multicollinearity.',
        keyPoints: [
          'With two features R_j² = r² = 0.943, so VIF = 1/(1-0.943) = 17.5 (> 10 severe).',
          'Coefficients: large standard errors, unstable signs/magnitudes — individual interpretation unreliable.',
          'Predictions: usually still accurate inside the data range because the combined effect is stable.',
          'Remedies: drop/merge one feature, collect more varied data, or use Ridge regularisation (Topic 5.4+).',
        ],
      },
    },
    // Topic 5.3
    {
      id: 'm5-qb-5',
      questionNumber: 5,
      part: 'B',
      marks: 5,
      question: 'Age = [22,28,35,42,50], income = [30000,45000,60000,85000,120000]. Standardise the first row and MinMax-scale the last row. State μ and σ used.',
      topicTag: '5.3 Feature Scaling & Standardization',
      modelAnswer: {
        shortSummary: 'First row z = [-1.352, -1.198]; last row MinMax = [1, 1].',
        keyPoints: [
          'Age: μ = 35.4, σ = 9.912 (population, sklearn scale_). Income: μ = 68000, σ = 31717.5.',
          'z_age = (22-35.4)/9.912 = -1.352; z_income = (30000-68000)/31717.5 = -1.198.',
          'MinMax uses min/max: age (50-22)/(50-22) = 1; income (120000-30000)/(120000-30000) = 1.',
          'Standardised values are in standard-deviation units, so features become comparable.',
        ],
      },
    },
    {
      id: 'm5-qb-6',
      questionNumber: 6,
      part: 'B',
      marks: 5,
      question: 'A=(22, ₹30000), B=(50, ₹120000), C=(24, ₹115000) with features (age, income). Raw Euclidean distances: AB = 90000.0, AC = 85000.0. After standardisation AB = 4.004, AC = 2.687. Explain what changed and why it matters for KNN.',
      topicTag: '5.3 Feature Scaling & Standardization',
      modelAnswer: {
        keyPoints: [
          'Raw distance is almost pure income difference; a 28-year age gap adds ~0.004 to AB.',
          'Standardisation puts both features in σ-units, so age and income contribute comparably.',
          'Nearest-neighbour order can flip once units stop dominating the geometry.',
          'KNN, SVM, clustering and PCA therefore require scaling before distance is meaningful.',
        ],
      },
    },
    // Topic 5.4
    {
      id: 'm5-qb-7',
      questionNumber: 7,
      part: 'B',
      marks: 5,
      question: '40 points from a quadratic signal plus noise are split 28 train / 12 test. A scaled pipeline (PolynomialFeatures + StandardScaler + LinearRegression) gives train/test RMSE: degree 1 = 1.801/1.859, degree 2 = 0.975/1.001, degree 5 = 0.942/1.177, degree 9 = 0.869/1.963. Compute each generalisation gap, diagnose bias/variance, and select a degree.',
      topicTag: '5.4 Model Training & Overfitting Checks',
      modelAnswer: {
        shortSummary: 'Select degree 2 (test RMSE 1.001, gap 0.026).',
        keyPoints: [
          'Gaps (test - train): degree 1 = 0.058, degree 2 = 0.026, degree 5 = 0.235, degree 9 = 1.093.',
          'Train RMSE falls monotonically with degree (1.801 → 0.869) — more flexibility always fits training data better, so train error cannot select complexity.',
          'Degree 1 underfits: both errors high (bias dominates, curve missed). Degree 9 overfits: lowest train error but test error nearly doubles vs degree 2 (variance dominates, noise memorised).',
          'Test RMSE is U-shaped with minimum at degree 2, matching the true quadratic signal — select degree 2.',
          'Protocol: split first, tune complexity by CV inside train, touch the held-out test set once at the end.',
        ],
      },
    },
    {
      id: 'm5-qb-8',
      questionNumber: 8,
      part: 'B',
      marks: 5,
      question: '5-fold CV (scaled polynomial pipeline, scoring neg_root_mean_squared_error) on the same 40 points gives fold RMSEs: degree 2 = [1.23, 0.90, 0.85, 1.01, 1.30], degree 5 = [14.84, 1.17, 0.91, 1.21, 8.51]. Compute mean ± std for each, explain the degree-5 spikes, and choose a degree. Why is CV safer than one train/test split here?',
      topicTag: '5.4 Model Training & Overfitting Checks',
      modelAnswer: {
        shortSummary: 'Degree 2: CV RMSE ≈ 1.060 ± 0.178. Degree 5: ≈ 5.327 ± 5.556. Choose degree 2.',
        keyPoints: [
          'Degree 2 folds are tightly clustered: mean ≈ 1.060, std ≈ 0.178 — stable across every held-out fold.',
          'Degree 5 mean ≈ 5.327 with std ≈ 5.556: two boundary folds explode (14.84, 8.51) because a degree-5 curve extrapolates wildly where the validation fold sits at the edge of x-range.',
          'Report mean ± std, not mean alone: huge std is itself evidence of high variance/instability.',
          'Choose degree 2 — lower mean and far lower spread.',
          'CV rotates the held-out fold K times and averages, so selection does not depend on one lucky/unlucky split; K = 5 or 10 balances variance against compute. Preprocessing must sit inside the pipeline so each fold refits it on its training part only.',
        ],
      },
    },
    // Topic 5.5
    {
      id: 'm5-qb-9',
      questionNumber: 9,
      part: 'B',
      marks: 5,
      question: 'Study hours [1..8], marks [48,55,61,66,74,79,86,92]. The fitted line is marks = 42.00 + 6.25×hours. Compute predictions, residuals, MAE, MSE, RMSE and R², and verify the residual-sum identity.',
      topicTag: '5.5 Prediction, Residuals & Interpretation',
      modelAnswer: {
        shortSummary: 'MAE = 0.438, MSE = 0.281, RMSE = 0.530 marks, R² = 0.9986; residuals sum to ~0.',
        keyPoints: [
          'Predictions ŷ = [48.25, 54.50, 60.75, 67.00, 73.25, 79.50, 85.75, 92.00].',
          'Residuals e = y - ŷ = [-0.25, 0.50, 0.25, -1.00, 0.75, -0.50, 0.25, 0.00]; positive = under-predicted, negative = over-predicted.',
          'Σe ≈ 0 (2.8e-14 in floating point): OLS with an intercept guarantees Σe_i = 0, from ∂RSS/∂β0 = 0.',
          'MAE = mean|e| = 3.50/8 = 0.438; RSS = Σe² = 2.25, MSE = 2.25/8 = 0.281, RMSE = √0.281 = 0.530 marks.',
          'R² = 1 - RSS/TSS = 1 - 2.25/1642.875 = 0.9986: 99.86% of marks variance explained. RMSE > MAE because squaring weights the -1.00 residual most.',
        ],
      },
    },
    {
      id: 'm5-qb-10',
      questionNumber: 10,
      part: 'B',
      marks: 5,
      question: 'House-price regression (price in lakhs) on sqft, beds, age gives: price = 15.850 + 0.031534×sqft + 4.9895×beds - 0.6590×age. Interpret each coefficient ceteris paribus, predict a 1500 sqft, 3-bed, 8-year-old house, and explain why the sqft coefficient only looks small.',
      topicTag: '5.5 Prediction, Residuals & Interpretation',
      modelAnswer: {
        shortSummary: 'Predicted price ≈ 72.85 lakhs.',
        keyPoints: [
          'sqft: +0.031534 lakhs per extra sqft holding beds and age fixed, i.e. about +3.15 lakhs per 100 sqft.',
          'beds: +4.9895 lakhs per extra bedroom at fixed sqft and age. age: -0.6590 lakhs per extra year of age at fixed sqft and beds.',
          'Intercept 15.850 lakhs is the prediction at 0 sqft/0 beds/0 years — outside the data, so it anchors the plane rather than describing a real house.',
          'Prediction: 15.850 + 0.031534×1500 + 4.9895×3 - 0.6590×8 = 15.850 + 47.301 + 14.969 - 5.272 ≈ 72.85 lakhs.',
          'Raw coefficient size reflects feature units (1 sqft is tiny next to 1 bedroom), not importance — standardise features before comparing magnitudes.',
        ],
      },
    },
    // Topic 5.6
    {
      id: 'm5-qb-11',
      questionNumber: 11,
      part: 'B',
      marks: 5,
      question: 'X = [[1],[2],[3],[4],[5]], y = [3.1, 5.0, 6.9, 9.2, 10.8]. Walk through the sklearn lifecycle: shapes, hasattr(est, "coef_") before/after fit, fitted coef_/intercept_, predict([[6],[7]]) and score(X, y).',
      topicTag: '5.6 Introduction to Scikit-Learn Estimators',
      modelAnswer: {
        shortSummary: 'coef_ = [1.96], intercept_ = 1.120, predictions [12.88, 14.84], train R² = 0.9978.',
        keyPoints: [
          'X shape (5, 1) is 2D (n_samples, n_features); y shape (5,) is 1D. Passing X as a flat list/Series would raise a 2D-array ValueError.',
          'est = LinearRegression() only sets hyperparameters: hasattr(est, "coef_") is False. After est.fit(X, y) it is True — trailing-underscore attributes are learned in fit.',
          'Fitted values: coef_ = [1.96], intercept_ = 1.120, i.e. ŷ = 1.120 + 1.96x.',
          'predict([[6],[7]]) = [12.88, 14.84] (1.120 + 1.96×6, 1.120 + 1.96×7) — note new X must keep the same 2D shape/column order.',
          'score(X, y) = 0.9978 is R² by default for regressors, here on training data, so it is an in-sample (optimistic) figure.',
        ],
      },
    },
    {
      id: 'm5-qb-12',
      questionNumber: 12,
      part: 'B',
      marks: 5,
      question: 'GridSearchCV over make_pipeline(PolynomialFeatures(), StandardScaler(), Ridge()) with param_grid degree [1,2,3] × alpha [0.1, 1.0, 10.0], cv=5, scoring="neg_root_mean_squared_error", returns best_params_ = {degree: 2, alpha: 0.1} and best_score_ = -0.906. How many fits ran, what is the best CV RMSE, why is degree 2 plausible, and how do you persist the winner?',
      topicTag: '5.6 Introduction to Scikit-Learn Estimators',
      modelAnswer: {
        shortSummary: '45 fits; best CV RMSE = 0.906 at degree 2, alpha 0.1.',
        keyPoints: [
          'Candidates = 3 degrees × 3 alphas = 9; each is cross-validated with 5 folds, so 9 × 5 = 45 fits, then the winner is refit on all training data as best_estimator_.',
          'Parameter names in the grid must be polynomialfeatures__degree and ridge__alpha (step__parameter); plain alpha would raise ValueError.',
          'best_score_ = -0.906 because sklearn maximises scores and negates errors: best CV RMSE = 0.906.',
          'Degree 2 winning matches a truly quadratic signal (Topic 5.4): degree 1 underfits, degree 3 adds variance; small alpha 0.1 gives mild shrinkage without much bias.',
          'Persist with joblib.dump(grid.best_estimator_, "model.joblib") — the whole pipeline (polynomial + scaler + Ridge), then joblib.load and predict; saving Ridge alone would lose the fitted scaler.',
        ],
      },
    },
  ],
  partCQuestions: [
    {
      id: 'm5-qc-1',
      questionNumber: 1,
      part: 'C',
      marks: 14,
      question: 'Derive the OLS estimators for simple linear regression from minimising SSE, interpret slope/intercept with a worked example, and discuss loss choice (MSE vs MAE), gradient descent as an alternative optimiser, and extrapolation risk.',
      topicTag: '5.1 Linear Regression Theory & Loss',
      modelAnswer: {
        shortSummary: 'Setting ∂SSE/∂β0 = ∂SSE/∂β1 = 0 gives β1 = Cov(x,y)/Var(x), β0 = ȳ - β1x̄.',
        keyPoints: [
          'Model ŷ = β0 + β1x; SSE(β) = Σ(y_i - β0 - β1x_i)²; partial derivatives set to zero give normal equations Σe_i = 0 and Σx_i e_i = 0.',
          'Solving: β1 = Σ(x_i-x̄)(y_i-ȳ)/Σ(x_i-x̄)² = Cov/Var; β0 = ȳ - β1x̄; line passes through (x̄, ȳ).',
          'Worked example: hours/marks data gives ŷ = 46.9 + 4.5x, SSE = 2.70, RMSE = 0.735, R² = 0.9868.',
          'MSE penalises outliers quadratically (one mark 70→95: slope 4.5→9.5); MAE is robust but non-differentiable at 0 and targets the median.',
          'Gradient descent β ← β - η∇L converges to the same optimum because MSE is convex; η choice and feature scale decide speed/stability.',
          'Extrapolation: predictions far outside observed x-range assume linearity continues — flag or refuse.',
          'Assumptions preview: linearity, independent errors, constant variance, approximate normality for inference.',
        ],
        diagramOrSteps: [
          'Scatter + fitted line with residual segments and squares',
          'Loss bowl over β1 with minimum at OLS slope',
          'Gradient-descent path descending the bowl',
        ],
      },
    },
    {
      id: 'm5-qc-2',
      questionNumber: 2,
      part: 'C',
      marks: 14,
      question: 'Develop multiple linear regression in matrix form: design matrix, normal equation derivation, dimension analysis, partial-coefficient interpretation, multicollinearity/VIF, adjusted R², and computational choice between closed form and gradient descent.',
      topicTag: '5.2 Multiple Linear Regression & Matrix Form',
      modelAnswer: {
        shortSummary: 'β = (XᵀX)⁻¹Xᵀy minimises ||y - Xβ||² when XᵀX is invertible.',
        keyPoints: [
          'Design matrix X (n×p) with ones column for intercept; ŷ = Xβ, residuals e = y - Xβ.',
          'Gradient of ||e||² set to zero: XᵀXβ = Xᵀy (normal equations); solve for β.',
          'Worked example: XᵀX = [[6,21,10],[21,91,46],[10,46,24]], Xᵀy = [383,1427,693], β = [46.909, 4.500, 0.705], R² = 0.9975, adjusted R² = 0.9958.',
          'Partial coefficients hold other features fixed; standardising features makes magnitudes comparable.',
          'Multicollinearity: corr = 0.971 → VIF = 17.5; unstable coefficients, stable predictions; remedies drop/merge/regularise.',
          'Adjusted R² penalises useless features; plain R² never decreases when features are added.',
          'Closed form costs O(p³) and fails when XᵀX singular; gradient descent scales to large p/n and needs scaling.',
        ],
        diagramOrSteps: [
          'Design matrix with ones column annotated n×p',
          'Normal-equation pipeline X → XᵀX → inverse → β',
          'VIF exploding as feature correlation → 1',
        ],
      },
    },
    {
      id: 'm5-qc-3',
      questionNumber: 3,
      part: 'C',
      marks: 14,
      question: 'Compare StandardScaler, MinMaxScaler and RobustScaler; explain leakage-safe fitting, effects on coefficients, gradient-descent conditioning and distance-based models, and give a decision guide for when scaling is required, optional or harmful.',
      topicTag: '5.3 Feature Scaling & Standardization',
      modelAnswer: {
        shortSummary: 'Scaling changes geometry and optimisation, not information; fit statistics on train only.',
        keyPoints: [
          'Formulas: z = (x-μ)/σ (sklearn σ is population, ddof=0); MinMax to [0,1]; Robust (x-median)/IQR.',
          'Worked values: age μ=35.4 σ=9.912, income μ=68000 σ=31717.5; first row z=[-1.352,-1.198], MinMax last row [1,1].',
          'Leakage: scaler fitted on full data contaminates validation; Pipeline fit-on-train prevents it.',
          'Coefficients: standardised β are per-σ effects and comparable; raw β are per-unit and unit-dependent.',
          'Gradient descent: unscaled features elongate the loss bowl (zigzag/divergence); scaling rounds it.',
          'Distance models: raw AB=90000.0 vs AC=85000.0 is income-only geometry; standardised 4.004 vs 2.687 restores age.',
          'Decision guide: required for GD/regularisation/KNN/SVM/PCA; optional for plain OLS prediction; unnecessary for trees; harmful if it destroys meaningful sparsity or leaks.',
        ],
        diagramOrSteps: [
          'Feature ranges before/after each scaler',
          'Elongated vs round loss bowl with descent paths',
          'Train-only fit → transform test pipeline',
        ],
      },
    },
    {
      id: 'm5-qc-4',
      questionNumber: 4,
      part: 'C',
      marks: 14,
      question: 'Design a leakage-safe model-training and overfitting-check protocol for polynomial regression: train/test splitting, bias-variance diagnosis with a worked degree sweep, K-fold cross-validation, learning curves, Ridge regularisation, and common leakage traps.',
      topicTag: '5.4 Model Training & Overfitting Checks',
      modelAnswer: {
        shortSummary: 'Split first, tune by CV inside train with preprocessing in a Pipeline, diagnose with train/test gaps, regularise, and touch test once.',
        keyPoints: [
          'Protocol: lock a held-out test set first (e.g. 28 train / 12 test of 40 points); all tuning happens by CV inside train; test is used once for the final honest estimate.',
          'Bias-variance: E[(y - f̂(x))²] = Bias² + Variance + σ². Simple models underfit (high bias), complex models overfit (high variance), σ² is irreducible.',
          'Worked sweep (scaled pipeline, train/test RMSE): degree 1 = 1.801/1.859 (underfit, gap 0.058), degree 2 = 0.975/1.001 (sweet spot, gap 0.026), degree 5 = 0.942/1.177, degree 9 = 0.869/1.963 (overfit, gap 1.093). Train error falls monotonically; test error is U-shaped.',
          'K-fold CV: rotate the validation fold K times (K = 5 or 10) and average. Degree 2 CV RMSE = 1.060 ± 0.178 vs degree 5 = 5.327 ± 5.556 with boundary-fold spikes [14.84, 1.17, 0.91, 1.21, 8.51] — mean and spread both expose instability that one split can hide.',
          'Learning curves: a wide train/validation gap that closes as n grows → collect more data or regularise; both errors plateauing high together → add features/complexity, more data will not help.',
          'Ridge: minimise Σ(y_i - ŷ_i)² + αΣw_j² on scaled features. Degree 9: α = 0.1 → train/test RMSE 0.987/1.026, ||w|| = 5.33; α = 1 → 1.098/1.126, ||w|| = 2.92; α = 10 → 1.397/1.331, ||w|| = 1.26. Moderate α trades a little bias for a large variance cut; too much α underfits.',
          'Leakage traps: fitting scaler/imputer/feature selection on all data before splitting, tuning on the test set, and duplicate/near-duplicate rows across splits — all inflate validation scores. A Pipeline refit inside each CV fold prevents preprocessing leakage.',
        ],
        diagramOrSteps: [
          'U-shaped test error vs degree with falling train error',
          'K-fold rotation diagram with per-fold RMSEs',
          'Learning curves: overfit gap vs underfit plateau',
          'Ridge weight norm and test RMSE vs alpha',
        ],
      },
    },
    {
      id: 'm5-qc-5',
      questionNumber: 5,
      part: 'C',
      marks: 14,
      question: 'A regression reports R² = 0.99. Explain why that alone is not enough: residual diagnostics (residuals-vs-fitted, Q-Q plot, leverage), error metrics (MAE/MSE/RMSE), R² vs adjusted R² with noise features, ceteris-paribus coefficient interpretation, and confidence vs prediction intervals.',
      topicTag: '5.5 Prediction, Residuals & Interpretation',
      modelAnswer: {
        shortSummary: 'Trust requires structureless residuals, the right error metric, penalised R² for feature count, and unit-aware interpretation — not R² alone.',
        keyPoints: [
          'Residuals e_i = y_i - ŷ_i (positive = under-predicted); OLS with intercept guarantees Σe_i = 0. Worked example marks = 42.00 + 6.25×hours: residuals [-0.25, 0.50, 0.25, -1.00, 0.75, -0.50, 0.25, 0.00], MAE = 0.438, MSE = 0.281, RMSE = 0.530, R² = 1 - 2.25/1642.875 = 0.9986.',
          'Residuals-vs-fitted: random band = healthy; U-shape = missing nonlinearity (add x²/transform); funnel = heteroscedasticity (log(y) or WLS; slopes unbiased but SEs/p-values unreliable). Two models with identical R²/RMSE can differ completely here.',
          'Q-Q plot: points on the 45° line → residuals approximately Normal (needed for exact intervals/p-values); S-curves or tail departures flag heavy tails/outliers.',
          'Leverage: points with x far from x̄ act as a long wrench on the slope; a high-leverage point with a large residual is influential — investigate, do not silently delete. Extrapolating far beyond the training x-range is the same danger at prediction time.',
          'Metrics: MAE = mean|e| (robust, y-units, typical error); MSE = mean(e²) (differentiable, squared units, outlier-dominated); RMSE = √MSE (y-units but still penalises big misses). Choose RMSE when large misses hurt disproportionately, MAE for typical error.',
          'R² = 1 - RSS/TSS never decreases when features are added in-sample. Adding noise features (n = 25): p = 1 → R² 0.9633, adj 0.9617; p = 3 → 0.9634, adj 0.9582; p = 6 → 0.9690, adj 0.9586; p = 11 → 0.9790, adj 0.9613. Plain R² rewards junk; adjusted R² = 1 - (1 - R²)(n - 1)/(n - p - 1) penalises it — or select by CV RMSE.',
          'Interpretation is ceteris paribus and unit-bound: price = 15.850 + 0.031534×sqft + 4.9895×beds - 0.6590×age (lakhs) predicts 72.85 lakhs at 1500 sqft/3 beds/8 years; +100 sqft ≈ +3.15 lakhs at fixed beds/age. Raw sizes are not importance — standardise to compare. Intercept is only literal if x = 0 is realistic and observed.',
          'Intervals: confidence interval bounds mean E[Y|x]; prediction interval for one new y is always wider because it adds irreducible σ².',
        ],
        diagramOrSteps: [
          'Residuals-vs-fitted: random band vs U-shape vs funnel',
          'Q-Q plot against the 45° Normal line',
          'High-leverage point tilting the fitted line',
          'R² rising and adjusted R² falling as noise features are added',
        ],
      },
    },
    {
      id: 'm5-qc-6',
      questionNumber: 6,
      part: 'C',
      marks: 14,
      question: 'Build an end-to-end scikit-learn workflow for tabular regression with mixed numeric/categorical data: estimator API and shapes, transformers, ColumnTransformer + Pipeline, swapping LinearRegression/Ridge/Lasso, GridSearchCV tuning, scoring conventions, and joblib persistence. Include a worked pipeline example.',
      topicTag: '5.6 Introduction to Scikit-Learn Estimators',
      modelAnswer: {
        shortSummary: 'One Pipeline object — ColumnTransformer preprocessing plus estimator — tuned by GridSearchCV and saved whole with joblib.',
        keyPoints: [
          'Uniform API: import → instantiate (hyperparameters, no underscore) → fit(X_train, y_train) → predict/score. X is 2D (n_samples, n_features), y is 1D (n_samples,); learned attributes end in _ (coef_, intercept_, best_params_) and exist only after fit. Worked micro-example: X = [[1]..[5]], y = [3.1, 5.0, 6.9, 9.2, 10.8] → coef_ = [1.96], intercept_ = 1.120, predict([[6],[7]]) = [12.88, 14.84], score = R² = 0.9978.',
          'Transformers reshape features (fit/transform); predictors learn y (fit/predict/score). fit_transform belongs on train only; test/production get transform with train statistics, else leakage and scale shift.',
          'ColumnTransformer routes columns in parallel: numeric → SimpleImputer(median) + StandardScaler, categorical → OneHotEncoder(handle_unknown="ignore") so unseen categories become all-zero rows instead of crashing.',
          'Worked pipeline: 10 houses (sqft with one NaN, age, city, price), 70/30 split (random_state=42), Pipeline(ColumnTransformer(...), Ridge(alpha=1.0)). Transformed width = 2 numeric + 3 city one-hots = 5 columns; test predictions [53.58, 62.11, 104.86] vs actuals [52, 58, 108], test R² = 0.9845. The imputer median and scaler statistics come from the 7 training rows only.',
          'Swapping estimators is one line because the API is shared: LinearRegression (unpenalised), Ridge L2 min ||y - Xw||² + α||w||² (smooth shrinkage, good with correlated features), Lasso L1 (drives weak weights to exactly zero, built-in feature selection). Regularised models need scaled features for a fair penalty.',
          'GridSearchCV tunes nested step__parameter grids by CV: degree [1,2,3] × ridge__alpha [0.1, 1.0, 10.0] with cv=5 is 9 candidates × 5 fits = 45 fits; best degree 2, alpha 0.1, best_score_ = -0.906 under neg_root_mean_squared_error, i.e. CV RMSE = 0.906 (sklearn maximises, so errors are negated).',
          'Persistence: joblib.dump the entire fitted Pipeline (or grid.best_estimator_), never the bare model; joblib.load then predict with a named DataFrame matching training columns to avoid feature-name warnings and guarantee identical preprocessing in production.',
        ],
        diagramOrSteps: [
          'Estimator lifecycle: instantiate → fit → predict/score, coef_ appearing after fit',
          'ColumnTransformer fan-out: numeric and categorical branches rejoining',
          'GridSearchCV candidate × fold grid with best cell highlighted',
          'joblib dump/load round-trip of the full Pipeline',
        ],
      },
    },
  ],
};
