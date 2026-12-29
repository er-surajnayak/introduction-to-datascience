export type TaskDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface TaskCheckpoint {
  label: string;
  expectedValue: string;
  meaning: string;
}

export interface RealWorldTask {
  id: string;
  taskNumber: number;
  moduleId: 'module-1' | 'module-2' | 'module-3' | 'module-4' | 'module-5';
  moduleNumber: number;
  moduleTitle: string;
  domain: 'Campus' | 'Fintech' | 'Healthcare' | 'E-Commerce' | 'Retail';
  difficulty: TaskDifficulty;
  estimatedMinutes: number;
  title: string;
  subtitle: string;
  topicTags: string[];
  scenario: string;
  datasetFilename: string;
  datasetRows: number;
  datasetColumns: string[];
  datasetCsv: string;
  guidedSteps: string[];
  starterCode: string;
  checkpoints: TaskCheckpoint[];
  solutionCode: string;
  expectedOutput: string;
  keyTakeaway: string;
}

export const realWorldTasks: RealWorldTask[] = [
  // ==================== MODULE 1 ====================
  {
    id: 'rwt-m1-1',
    taskNumber: 1,
    moduleId: 'module-1',
    moduleNumber: 1,
    moduleTitle: 'Introduction to Data Science',
    domain: 'Campus',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    title: 'Campus Attendance & Placement Signal Audit',
    subtitle: 'Turn raw student records into an actionable early-warning insight.',
    topicTags: ['Data → Insight', 'Pandas GroupBy', 'Correlation'],
    scenario:
      'Your college placement cell handed you records for 10 graduating students. They want to know whether maintaining 75%+ attendance separates placed students from at-risk students, and how tightly weekly study hours track final marks.',
    datasetFilename: 'campus_placement_m1.csv',
    datasetRows: 10,
    datasetColumns: ['student_id', 'attendance_pct', 'study_hrs_wk', 'marks', 'placed'],
    datasetCsv: `student_id,attendance_pct,study_hrs_wk,marks,placed
S01,92,18,89,1
S02,55,4,48,0
S03,85,14,82,1
S04,68,7,61,0
S05,90,16,86,1
S06,49,3,42,0
S07,78,11,75,1
S08,61,5,54,0
S09,88,15,84,1
S10,73,9,69,1`,
    guidedSteps: [
      'Load the inline CSV into a Pandas DataFrame using io.StringIO.',
      'Create a band column labeling attendance >= 75 as "High (>=75%)" else "Low (<75%)".',
      'Group by band to compute count, mean marks, and placement rate.',
      'Compute overall mean marks and Pearson correlation between study_hrs_wk and marks.',
    ],
    starterCode: `import io
import numpy as np
import pandas as pd

csv_data = """student_id,attendance_pct,study_hrs_wk,marks,placed
S01,92,18,89,1
S02,55,4,48,0
S03,85,14,82,1
S04,68,7,61,0
S05,90,16,86,1
S06,49,3,42,0
S07,78,11,75,1
S08,61,5,54,0
S09,88,15,84,1
S10,73,9,69,1"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: create attendance band column and aggregate
# TODO: print overall mean marks and correlation`,
    checkpoints: [
      {
        label: 'High vs Low Placement Rate',
        expectedValue: '100% (1.0) vs 20% (0.2)',
        meaning: 'Students at 75%+ attendance show a 5× higher placement rate in this cohort — a strong early-warning signal, though small n=10 requires checking larger cohorts before automating policy.',
      },
      {
        label: 'Study Hours ↔ Marks Correlation',
        expectedValue: '0.9851',
        meaning: 'Near +1.0 confirms study time and marks move together tightly in a straight line (association, not proof of sole causation).',
      },
    ],
    solutionCode: `import io
import numpy as np
import pandas as pd

csv_data = """student_id,attendance_pct,study_hrs_wk,marks,placed
S01,92,18,89,1
S02,55,4,48,0
S03,85,14,82,1
S04,68,7,61,0
S05,90,16,86,1
S06,49,3,42,0
S07,78,11,75,1
S08,61,5,54,0
S09,88,15,84,1
S10,73,9,69,1"""

df = pd.read_csv(io.StringIO(csv_data))
df["band"] = np.where(df["attendance_pct"] >= 75, "High (>=75%)", "Low (<75%)")
summary = df.groupby("band").agg(
    count=("student_id", "count"),
    mean_marks=("marks", "mean"),
    place_rate=("placed", "mean"),
)
print(summary.round(2).to_string())
print(f"Overall mean marks: {df['marks'].mean():.1f}, corr(study, marks): {df['study_hrs_wk'].corr(df['marks']):.4f}")`,
    expectedOutput: `              count  mean_marks  place_rate
band                                       
High (>=75%)      5        83.2         1.0
Low (<75%)        5        54.8         0.2
Overall mean marks: 69.0, corr(study, marks): 0.9851`,
    keyTakeaway: 'Data → Information (mean 69.0) → Insight (83.2 vs 54.8 marks) → Decision (mentor students below 75% attendance).',
  },
  {
    id: 'rwt-m1-2',
    taskNumber: 2,
    moduleId: 'module-1',
    moduleNumber: 1,
    moduleTitle: 'Introduction to Data Science',
    domain: 'Campus',
    difficulty: 'Beginner',
    estimatedMinutes: 15,
    title: 'NumPy Exam Matrix Vectorized Normalizer',
    subtitle: 'Standardize multi-subject scores using broadcasting and axis aggregations.',
    topicTags: ['NumPy', 'Broadcasting', 'Axis Math', 'Z-Score'],
    scenario:
      'Six students completed Math, Physics, and Chemistry exams with slightly different difficulty spreads. Use NumPy vectorized operations (zero Python loops!) to compute per-subject statistics, rank the top student, and standardize every score into a z-score.',
    datasetFilename: 'exam_matrix_m1.csv',
    datasetRows: 6,
    datasetColumns: ['student', 'math', 'physics', 'chemistry'],
    datasetCsv: `student,math,physics,chemistry
Aarav,78,82,80
Diya,92,88,95
Kabir,64,70,68
Meera,85,90,87
Rohan,56,62,60
Sana,88,84,91`,
    guidedSteps: [
      'Extract the 3 numeric subject columns into a 2D float NumPy array M.',
      'Compute column means and standard deviations using axis=0 (default ddof=0).',
      'Standardize the whole matrix via broadcasting: Z = (M - col_mean) / col_std.',
      'Identify the student with the highest row average using axis=1 and argmax().',
    ],
    starterCode: `import io
import numpy as np
import pandas as pd

csv_data = """student,math,physics,chemistry
Aarav,78,82,80
Diya,92,88,95
Kabir,64,70,68
Meera,85,90,87
Rohan,56,62,60
Sana,88,84,91"""

df = pd.read_csv(io.StringIO(csv_data))
M = df[["math", "physics", "chemistry"]].to_numpy(dtype=float)
# TODO: compute col_mean, col_std, Z, and top student`,
    checkpoints: [
      {
        label: 'Matrix Shape & Subject Means',
        expectedValue: '(6, 3) | [77.17, 79.33, 80.17]',
        meaning: 'axis=0 collapses the 6 student rows, leaving 1 mean per subject column.',
      },
      {
        label: 'Aarav Standardized Z-Score Row',
        expectedValue: '[0.064, 0.265, -0.013]',
        meaning: 'Positive values sit above the subject mean; -0.013 sits virtually right on the Chemistry average.',
      },
    ],
    solutionCode: `import io
import numpy as np
import pandas as pd

csv_data = """student,math,physics,chemistry
Aarav,78,82,80
Diya,92,88,95
Kabir,64,70,68
Meera,85,90,87
Rohan,56,62,60
Sana,88,84,91"""

df = pd.read_csv(io.StringIO(csv_data))
M = df[["math", "physics", "chemistry"]].to_numpy(dtype=float)
col_mean = M.mean(axis=0)
col_std = M.std(axis=0)
Z = (M - col_mean) / col_std
print("shape:", M.shape)
print("subject_means:", np.round(col_mean, 2).tolist())
print("subject_stds:", np.round(col_std, 2).tolist())
print("top_student:", df.loc[M.mean(axis=1).argmax(), "student"], f"avg={M.mean(axis=1).max():.2f}")
print("Z_row0:", np.round(Z[0], 3).tolist())`,
    expectedOutput: `shape: (6, 3)
subject_means: [77.17, 79.33, 80.17]
subject_stds: [13.04, 10.04, 12.51]
top_student: Diya avg=91.67
Z_row0: [0.064, 0.265, -0.013]`,
    keyTakeaway: 'NumPy broadcasting aligns (6, 3) − (3,) cleanly without loops, turning raw marks into unit-free z-scores.',
  },

  // ==================== MODULE 2 ====================
  {
    id: 'rwt-m2-1',
    taskNumber: 3,
    moduleId: 'module-2',
    moduleNumber: 2,
    moduleTitle: 'Data Collection and Preprocessing',
    domain: 'Fintech',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    title: 'Fintech Missing Transactions & Currency Cleaner',
    subtitle: 'Strip currency strings, normalize messy category casing, and impute missing values.',
    topicTags: ['Missing Data', 'Imputation', 'String Cleaning', 'Pandas'],
    scenario:
      'A payment gateway export contains "$"-prefixed amount strings, two missing amounts from dropped API packets, and inconsistent payment channel casing ("UPI", "upi", "CARD", "Card"). Clean it for accurate daily volume reporting.',
    datasetFilename: 'fintech_txns_m2.csv',
    datasetRows: 8,
    datasetColumns: ['txn_id', 'customer', 'amount_raw', 'channel', 'status'],
    datasetCsv: `txn_id,customer,amount_raw,channel,status
T101,C01,$120.50,UPI,ok
T102,C02,NaN,Card,ok
T103,C03,$85.00,UPI,ok
T104,C04,$210.25,NetBank,ok
T105,C05,NaN,Card,ok
T106,C06,$95.75,upi,ok
T107,C07,$150.00,CARD,ok
T108,C08,$110.00,UPI,ok`,
    guidedSteps: [
      'Strip "$" from amount_raw and cast to float.',
      'Standardize channel with .str.strip().str.upper() so "upi" merges with "UPI".',
      'Compute the median amount and impute the 2 missing transactions.',
      'Verify missing_after == 0, channel counts, and total volume.',
    ],
    starterCode: `import io
import pandas as pd

csv_data = """txn_id,customer,amount_raw,channel,status
T101,C01,$120.50,UPI,ok
T102,C02,NaN,Card,ok
T103,C03,$85.00,UPI,ok
T104,C04,$210.25,NetBank,ok
T105,C05,NaN,Card,ok
T106,C06,$95.75,upi,ok
T107,C07,$150.00,CARD,ok
T108,C08,$110.00,UPI,ok"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: clean amount_raw, standardize channel, median-impute NaN`,
    checkpoints: [
      {
        label: 'Median Imputation Value',
        expectedValue: '$115.25',
        meaning: 'Median resists the $210.25 spike better than the mean, filling both missing Card payments conservatively.',
      },
      {
        label: 'Normalized Channel Counts',
        expectedValue: "{'CARD': 3, 'NETBANK': 1, 'UPI': 4}",
        meaning: 'Without casing normalization, "UPI" and "upi" would have been double-counted as separate payment rails.',
      },
    ],
    solutionCode: `import io
import pandas as pd

csv_data = """txn_id,customer,amount_raw,channel,status
T101,C01,$120.50,UPI,ok
T102,C02,NaN,Card,ok
T103,C03,$85.00,UPI,ok
T104,C04,$210.25,NetBank,ok
T105,C05,NaN,Card,ok
T106,C06,$95.75,upi,ok
T107,C07,$150.00,CARD,ok
T108,C08,$110.00,UPI,ok"""

df = pd.read_csv(io.StringIO(csv_data))
df["amount"] = df["amount_raw"].str.replace("$", "", regex=False).astype(float)
df["channel"] = df["channel"].str.strip().str.upper()
missing_before = int(df["amount"].isna().sum())
med = float(df["amount"].median())
df["amount"] = df["amount"].fillna(med)
print(f"missing_before={missing_before}, missing_after={int(df['amount'].isna().sum())}, median_fill={med:.2f}")
print("channels:", df["channel"].value_counts().sort_index().to_dict())
print(f"total_volume=\${df['amount'].sum():.2f}, mean=\${df['amount'].mean():.2f}")`,
    expectedOutput: `missing_before=2, missing_after=0, median_fill=115.25
channels: {'CARD': 3, 'NETBANK': 1, 'UPI': 4}
total_volume=$1002.00, mean=$125.25`,
    keyTakeaway: 'Clean strings and casing BEFORE aggregating or imputing — otherwise dirty labels silently split your metrics.',
  },
  {
    id: 'rwt-m2-2',
    taskNumber: 4,
    moduleId: 'module-2',
    moduleNumber: 2,
    moduleTitle: 'Data Collection and Preprocessing',
    domain: 'Healthcare',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    title: 'Healthcare Vitals IQR Outlier Audit',
    subtitle: 'Detect a corrupted wearable heart-rate reading and quantify its pull on the mean.',
    topicTags: ['Outliers', 'IQR Rule', 'Mean vs Median'],
    scenario:
      'A clinic collected resting heart-rate readings from 10 patients using wrist sensors. One sensor glitched mid-reading. Apply Tukey’s 1.5×IQR rule to flag the anomaly and prove why the median survives while the mean gets dragged upward.',
    datasetFilename: 'clinic_vitals_m2.csv',
    datasetRows: 10,
    datasetColumns: ['patient_id', 'hr_bpm', 'systolic_bp', 'visit_date'],
    datasetCsv: `patient_id,hr_bpm,systolic_bp,visit_date
P01,72,118,2026-01-03
P02,75,122,2026-01-04
P03,68,115,2026-01-05
P04,79,126,2026-01-06
P05,74,120,2026-01-07
P06,165,124,2026-01-08
P07,71,119,2026-01-09
P08,76,125,2026-01-10
P09,73,121,2026-01-11
P10,70,117,2026-01-12`,
    guidedSteps: [
      'Compute Q1 (25th), Q3 (75th), and IQR = Q3 − Q1 on hr_bpm.',
      'Calculate Tukey fences: [Q1 − 1.5×IQR, Q3 + 1.5×IQR].',
      'Flag rows outside the fences and print their patient_id and hr_bpm.',
      'Compare raw mean, clean mean, and raw median.',
    ],
    starterCode: `import io
import pandas as pd

csv_data = """patient_id,hr_bpm,systolic_bp,visit_date
P01,72,118,2026-01-03
P02,75,122,2026-01-04
P03,68,115,2026-01-05
P04,79,126,2026-01-06
P05,74,120,2026-01-07
P06,165,124,2026-01-08
P07,71,119,2026-01-09
P08,76,125,2026-01-10
P09,73,121,2026-01-11
P10,70,117,2026-01-12"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: apply 1.5*IQR fence rule`,
    checkpoints: [
      {
        label: 'Flagged Outlier',
        expectedValue: 'P06 (165 bpm), bounds [64.50, 82.50]',
        meaning: 'P06 sits far above the upper fence; in healthcare, always verify whether it is a sensor error or a genuine medical emergency before dropping!',
      },
      {
        label: 'Mean vs Median Pull',
        expectedValue: 'raw_mean=82.30 vs clean_mean=73.11 vs raw_median=73.50',
        meaning: 'One spike dragged the mean up by +9.19 bpm while the raw median stayed within 0.39 bpm of the clean mean.',
      },
    ],
    solutionCode: `import io
import pandas as pd

csv_data = """patient_id,hr_bpm,systolic_bp,visit_date
P01,72,118,2026-01-03
P02,75,122,2026-01-04
P03,68,115,2026-01-05
P04,79,126,2026-01-06
P05,74,120,2026-01-07
P06,165,124,2026-01-08
P07,71,119,2026-01-09
P08,76,125,2026-01-10
P09,73,121,2026-01-11
P10,70,117,2026-01-12"""

df = pd.read_csv(io.StringIO(csv_data))
q1, q3 = df["hr_bpm"].quantile([0.25, 0.75])
iqr = q3 - q1
lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr
outliers = df[(df["hr_bpm"] < lo) | (df["hr_bpm"] > hi)]
clean_hr = df.loc[df["hr_bpm"].between(lo, hi), "hr_bpm"]
print(f"Q1={q1:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}, bounds=[{lo:.2f}, {hi:.2f}]")
print("outlier_ids:", outliers["patient_id"].tolist(), "values:", outliers["hr_bpm"].tolist())
print(f"raw_mean={df['hr_bpm'].mean():.2f}, clean_mean={clean_hr.mean():.2f}, raw_median={df['hr_bpm'].median():.2f}")`,
    expectedOutput: `Q1=71.25, Q3=75.75, IQR=4.50, bounds=[64.50, 82.50]
outlier_ids: ['P06'] values: [165]
raw_mean=82.30, clean_mean=73.11, raw_median=73.50`,
    keyTakeaway: 'Flag outliers statistically first, then apply domain judgment — never blindly delete a high heart rate!',
  },

  // ==================== MODULE 3 ====================
  {
    id: 'rwt-m3-1',
    taskNumber: 5,
    moduleId: 'module-3',
    moduleNumber: 3,
    moduleTitle: 'Exploratory Data Analysis',
    domain: 'E-Commerce',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    title: 'E-Commerce Order Skew & Pearson vs. Spearman',
    subtitle: 'Diagnose heavy right-skew and see why rank correlation beats linear r.',
    topicTags: ['Skewness', 'Pearson', 'Spearman', 'EDA'],
    scenario:
      'An e-commerce growth team wants to quantify how strongly session duration relates to order value. One bulk corporate order ($390) skews the distribution heavily. Compare Pearson linear correlation with Spearman rank correlation.',
    datasetFilename: 'ecommerce_orders_m3.csv',
    datasetRows: 10,
    datasetColumns: ['order_id', 'items', 'session_min', 'order_value'],
    datasetCsv: `order_id,items,session_min,order_value
O01,1,3.2,24
O02,2,5.5,48
O03,1,4.0,29
O04,3,8.1,72
O05,2,6.0,55
O06,4,10.5,98
O07,2,5.8,51
O08,5,12.0,145
O09,3,7.9,76
O10,8,15.5,390`,
    guidedSteps: [
      'Compute mean, median, and sample skewness of order_value.',
      'Calculate Pearson correlation between session_min and order_value.',
      'Calculate Spearman rank correlation on the exact same pair.',
      'Explain why Spearman is higher than Pearson here.',
    ],
    starterCode: `import io
import pandas as pd

csv_data = """order_id,items,session_min,order_value
O01,1,3.2,24
O02,2,5.5,48
O03,1,4.0,29
O04,3,8.1,72
O05,2,6.0,55
O06,4,10.5,98
O07,2,5.8,51
O08,5,12.0,145
O09,3,7.9,76
O10,8,15.5,390"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: print mean, median, skew, pearson r, spearman rs`,
    checkpoints: [
      {
        label: 'Right-Skew Signature',
        expectedValue: 'mean=98.80 > median=63.50, skew=2.594',
        meaning: 'Whenever mean far exceeds median with skew > 1, report median + IQR instead of relying solely on the average.',
      },
      {
        label: 'Pearson vs Spearman',
        expectedValue: 'Pearson=0.8897 vs Spearman=0.9879',
        meaning: 'The $390 bulk order bends the straight line downward, hurting Pearson — while rank order stays almost perfectly monotonic (Spearman ≈ 0.99).',
      },
    ],
    solutionCode: `import io
import pandas as pd

csv_data = """order_id,items,session_min,order_value
O01,1,3.2,24
O02,2,5.5,48
O03,1,4.0,29
O04,3,8.1,72
O05,2,6.0,55
O06,4,10.5,98
O07,2,5.8,51
O08,5,12.0,145
O09,3,7.9,76
O10,8,15.5,390"""

df = pd.read_csv(io.StringIO(csv_data))
val = df["order_value"]
print(f"mean={val.mean():.2f}, median={val.median():.2f}, skew={val.skew():.3f}")
print(f"pearson_r(session,value)={df['session_min'].corr(val, method='pearson'):.4f}")
print(f"spearman_r(session,value)={df['session_min'].corr(val, method='spearman'):.4f}")`,
    expectedOutput: `mean=98.80, median=63.50, skew=2.594
pearson_r(session,value)=0.8897
spearman_r(session,value)=0.9879`,
    keyTakeaway: 'Plot before picking r: curved or skewed monotonic relationships shine under Spearman.',
  },
  {
    id: 'rwt-m3-2',
    taskNumber: 6,
    moduleId: 'module-3',
    moduleNumber: 3,
    moduleTitle: 'Exploratory Data Analysis',
    domain: 'Retail',
    difficulty: 'Advanced',
    estimatedMinutes: 25,
    title: 'Retail Store Layout One-Way ANOVA Test',
    subtitle: 'Test whether three store layouts produce genuinely different daily sales.',
    topicTags: ['ANOVA', 'Hypothesis Testing', 'F-statistic', 'p-value'],
    scenario:
      'A retail chain tested three aisle layouts (A, B, C) over 5 days each. Instead of running multiple risky pairwise t-tests, execute a single one-way ANOVA F-test at α = 0.05 to check if at least one layout differs significantly.',
    datasetFilename: 'retail_layouts_m3.csv',
    datasetRows: 15,
    datasetColumns: ['layout', 'daily_sales'],
    datasetCsv: `layout,daily_sales
A,112
A,118
A,115
A,120
A,110
B,134
B,138
B,130
B,142
B,136
C,119
C,124
C,121
C,116
C,125`,
    guidedSteps: [
      'Split daily_sales into three groups for layouts A, B, and C.',
      'Print group means to inspect practical effect size.',
      'Run scipy.stats.f_oneway(gA, gB, gC) to obtain F and p-value.',
      'Decide H₀: reject if p < 0.05.',
    ],
    starterCode: `import io
import pandas as pd
from scipy import stats

csv_data = """layout,daily_sales
A,112
A,118
A,115
A,120
A,110
B,134
B,138
B,130
B,142
B,136
C,119
C,124
C,121
C,116
C,125"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: run one-way ANOVA and interpret F and p-value`,
    checkpoints: [
      {
        label: 'F-Statistic & p-Value',
        expectedValue: 'F=34.752, p=0.000010',
        meaning: 'Between-layout variance dwarfs within-layout daily noise by 34.8×, giving overwhelming evidence (p ≪ 0.05) that layout affects sales.',
      },
      {
        label: 'Practical Winner',
        expectedValue: 'Layout B mean = 136.0 (+21 vs A, +15 vs C)',
        meaning: 'Statistical significance confirms the difference is real; the +21/day lift confirms it is practically worth rolling out (follow up with Tukey HSD).',
      },
    ],
    solutionCode: `import io
import pandas as pd
from scipy import stats

csv_data = """layout,daily_sales
A,112
A,118
A,115
A,120
A,110
B,134
B,138
B,130
B,142
B,136
C,119
C,124
C,121
C,116
C,125"""

df = pd.read_csv(io.StringIO(csv_data))
gA = df[df["layout"] == "A"]["daily_sales"]
gB = df[df["layout"] == "B"]["daily_sales"]
gC = df[df["layout"] == "C"]["daily_sales"]
f_stat, p_val = stats.f_oneway(gA, gB, gC)
print("means:", df.groupby("layout")["daily_sales"].mean().round(2).to_dict())
print(f"F={f_stat:.3f}, p={p_val:.6f}")
print("decision:", "Reject H0 (layouts differ)" if p_val < 0.05 else "Fail to reject H0")`,
    expectedOutput: `means: {'A': 115.0, 'B': 136.0, 'C': 121.0}
F=34.752, p=0.000010
decision: Reject H0 (layouts differ)`,
    keyTakeaway: 'ANOVA protects against false positives across 3+ groups; reject H₀ tells you *at least one* mean differs.',
  },

  // ==================== MODULE 4 ====================
  {
    id: 'rwt-m4-1',
    taskNumber: 7,
    moduleId: 'module-4',
    moduleNumber: 4,
    moduleTitle: 'Time Series and Trend Analysis',
    domain: 'Campus',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    title: 'Campus Café Rolling Demand & Spike Smoothing',
    subtitle: 'Compare SMA(3) vs EMA(α=0.4) through an exam-week flash spike.',
    topicTags: ['Moving Average', 'SMA', 'EMA', 'RMSE'],
    scenario:
      'On Day 9, an exam marathon caused campus café coffee sales to jump from 153 to 238 cups before returning to normal. Compare a 3-day Simple Moving Average against an Exponential Moving Average (α = 0.4) and score leakage-free 1-step-ahead RMSE.',
    datasetFilename: 'cafe_daily_m4.csv',
    datasetRows: 12,
    datasetColumns: ['day', 'cups_sold'],
    datasetCsv: `day,cups_sold
1,118
2,132
3,129
4,141
5,156
6,144
7,149
8,153
9,238
10,156
11,152
12,160`,
    guidedSteps: [
      'Compute trailing 3-day SMA via .rolling(3).mean().',
      'Compute recursive EMA via .ewm(alpha=0.4, adjust=False).mean().',
      'Inspect Day 9 and Day 12 values to compare spike absorption.',
      'Shift both smoothed curves forward by 1 step before computing RMSE.',
    ],
    starterCode: `import io
import pandas as pd
from sklearn.metrics import root_mean_squared_error

csv_data = """day,cups_sold
1,118
2,132
3,129
4,141
5,156
6,144
7,149
8,153
9,238
10,156
11,152
12,160"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: compute sma_3, ema_04, and shifted 1-step RMSE`,
    checkpoints: [
      {
        label: 'Day 9 Spike Response',
        expectedValue: 'SMA3=180.0 vs EMA0.4=184.16',
        meaning: 'EMA weights the newest observation at 40% (vs SMA’s 33.3%), reacting slightly faster on Day 9 and decaying smoothly afterward.',
      },
      {
        label: 'Leakage-Free 1-Step RMSE',
        expectedValue: 'SMA3=34.45 vs EMA0.4=33.71',
        meaning: 'Always evaluate y_t against yesterday’s smoothed estimate (shift(1)) so you never cheat by predicting today with today’s sales.',
      },
    ],
    solutionCode: `import io
import pandas as pd
from sklearn.metrics import root_mean_squared_error

csv_data = """day,cups_sold
1,118
2,132
3,129
4,141
5,156
6,144
7,149
8,153
9,238
10,156
11,152
12,160"""

df = pd.read_csv(io.StringIO(csv_data))
df["sma_3"] = df["cups_sold"].rolling(3).mean()
df["ema_04"] = df["cups_sold"].ewm(alpha=0.4, adjust=False).mean()
print("Day 9 raw/SMA3/EMA:", df.loc[df["day"] == 9, ["cups_sold", "sma_3", "ema_04"]].round(2).to_dict("records")[0])
print("Day 12 raw/SMA3/EMA:", df.loc[df["day"] == 12, ["cups_sold", "sma_3", "ema_04"]].round(2).to_dict("records")[0])
sma_pred = df["sma_3"].shift(1).dropna()
ema_pred = df["ema_04"].shift(1).loc[sma_pred.index]
act = df["cups_sold"].loc[sma_pred.index]
print(f"1-step RMSE -> SMA3={root_mean_squared_error(act, sma_pred):.2f}, EMA0.4={root_mean_squared_error(act, ema_pred):.2f}")`,
    expectedOutput: `Day 9 raw/SMA3/EMA: {'cups_sold': 238, 'sma_3': 180.0, 'ema_04': 184.16}
Day 12 raw/SMA3/EMA: {'cups_sold': 160, 'sma_3': 156.0, 'ema_04': 162.72}
1-step RMSE -> SMA3=34.45, EMA0.4=33.71`,
    keyTakeaway: 'Shift smoothed features by 1 before scoring — unshifted moving averages leak the answer.',
  },
  {
    id: 'rwt-m4-2',
    taskNumber: 8,
    moduleId: 'module-4',
    moduleNumber: 4,
    moduleTitle: 'Time Series and Trend Analysis',
    domain: 'Retail',
    difficulty: 'Advanced',
    estimatedMinutes: 25,
    title: 'Quarterly Retail Seasonality & Lag-4 Autocorrelation',
    subtitle: 'Extract additive seasonal effects, YoY growth, and quarterly memory.',
    topicTags: ['Seasonality', 'Decomposition', 'Autocorrelation'],
    scenario:
      'A retailer tracked 3 years of quarterly revenue ($k). Every Q4 spikes from holiday shopping while Q1 dips. Quantify the additive seasonal effect per quarter, measure true Q4 year-over-year growth, and confirm repeating memory at lag 4.',
    datasetFilename: 'retail_quarterly_m4.csv',
    datasetRows: 12,
    datasetColumns: ['quarter', 'revenue_k'],
    datasetCsv: `quarter,revenue_k
Q1_Y1,120
Q2_Y1,155
Q3_Y1,142
Q4_Y1,205
Q1_Y2,132
Q2_Y2,168
Q3_Y2,154
Q4_Y2,222
Q1_Y3,146
Q2_Y3,182
Q3_Y3,168
Q4_Y3,240`,
    guidedSteps: [
      'Extract the quarter label ("Q1"–"Q4") from the quarter column.',
      'Subtract the overall mean from each quarter’s mean to estimate additive seasonal indices.',
      'Compute Year-1 Q4 to Year-3 Q4 percentage growth.',
      'Measure lag-4 autocorrelation via Pandas .autocorr(lag=4).',
    ],
    starterCode: `import io
import pandas as pd

csv_data = """quarter,revenue_k
Q1_Y1,120
Q2_Y1,155
Q3_Y1,142
Q4_Y1,205
Q1_Y2,132
Q2_Y2,168
Q3_Y2,154
Q4_Y2,222
Q1_Y3,146
Q2_Y3,182
Q3_Y3,168
Q4_Y3,240"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: additive seasonal indices, YoY Q4 growth, and lag-4 autocorr`,
    checkpoints: [
      {
        label: 'Q4 vs Q1 Seasonal Swing',
        expectedValue: 'Q4: +52.83 | Q1: −36.83',
        meaning: 'Additive indices sum to 0. Raw Q4→Q1 drops look alarming (−$89.66k) even when underlying business grows every year.',
      },
      {
        label: 'Lag-4 Autocorrelation',
        expectedValue: '0.9998',
        meaning: 'Near-perfect correlation 4 quarters apart confirms rock-solid annual seasonality (period m = 4).',
      },
    ],
    solutionCode: `import io
import pandas as pd

csv_data = """quarter,revenue_k
Q1_Y1,120
Q2_Y1,155
Q3_Y1,142
Q4_Y1,205
Q1_Y2,132
Q2_Y2,168
Q3_Y2,154
Q4_Y2,222
Q1_Y3,146
Q2_Y3,182
Q3_Y3,168
Q4_Y3,240"""

df = pd.read_csv(io.StringIO(csv_data))
df["q"] = df["quarter"].str[:2]
overall_mean = df["revenue_k"].mean()
q_means = df.groupby("q")["revenue_k"].mean()
season_idx = (q_means - overall_mean).round(2)
print(f"overall_mean={overall_mean:.2f}")
print("additive_q_effect:", season_idx.to_dict())
y = df["revenue_k"].to_numpy()
print(f"YoY Q4 growth (Y1->Y3): {((y[11]-y[3])/y[3])*100:.1f}%")
print("lag4_autocorr:", round(float(df["revenue_k"].autocorr(lag=4)), 4))`,
    expectedOutput: `overall_mean=169.50
additive_q_effect: {'Q1': -36.83, 'Q2': -1.17, 'Q3': -14.83, 'Q4': 52.83}
YoY Q4 growth (Y1->Y3): 17.1%
lag4_autocorr: 0.9998`,
    keyTakeaway: 'Never compare Q4 to Q1 directly — compare same-quarter YoY or seasonally adjust first.',
  },

  // ==================== MODULE 5 ====================
  {
    id: 'rwt-m5-1',
    taskNumber: 9,
    moduleId: 'module-5',
    moduleNumber: 5,
    moduleTitle: 'Linear Regression and Model Building',
    domain: 'Fintech',
    difficulty: 'Intermediate',
    estimatedMinutes: 20,
    title: 'Fintech Credit Limit OLS & Residual Audit',
    subtitle: 'Fit OLS regression, verify Σeᵢ = 0, and predict an approved credit limit.',
    topicTags: ['OLS', 'Residuals', 'R²', 'Scikit-Learn'],
    scenario:
      'A digital bank wants a transparent baseline rule relating verified annual income ($k) to approved credit limit ($k). Fit Ordinary Least Squares, confirm residuals balance at zero, report RMSE and R², and score a $120k applicant.',
    datasetFilename: 'credit_limits_m5.csv',
    datasetRows: 8,
    datasetColumns: ['income_k', 'credit_limit_k'],
    datasetCsv: `income_k,credit_limit_k
40,12
55,18
70,22
85,29
100,33
115,40
130,44
145,51`,
    guidedSteps: [
      'Select X = df[["income_k"]] (2D DataFrame!) and y = df["credit_limit_k"].',
      'Fit LinearRegression() and print intercept and slope.',
      'Check sum of residuals, RMSE, and R².',
      'Predict the credit limit for income_k = 120 using a named DataFrame.',
    ],
    starterCode: `import io
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import root_mean_squared_error, r2_score

csv_data = """income_k,credit_limit_k
40,12
55,18
70,22
85,29
100,33
115,40
130,44
145,51"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: fit LinearRegression, audit residuals, predict income=120k`,
    checkpoints: [
      {
        label: 'OLS Rule & Residual Sum',
        expectedValue: 'limit = -2.72 + 0.3659 * income | Σeᵢ ≈ 0',
        meaning: 'Every extra $1k in income adds ~$366 to credit limit. Note intercept −2.72 is meaningless at $0 income (outside observed $40k–$145k range).',
      },
      {
        label: 'Prediction at $120k Income',
        expectedValue: '41.19k (RMSE=0.695, R²=0.9970)',
        meaning: 'Predictions sit well inside the observed range with tight residuals averaging under $0.7k.',
      },
    ],
    solutionCode: `import io
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import root_mean_squared_error, r2_score

csv_data = """income_k,credit_limit_k
40,12
55,18
70,22
85,29
100,33
115,40
130,44
145,51"""

df = pd.read_csv(io.StringIO(csv_data))
X9 = df[["income_k"]]
y9 = df["credit_limit_k"]
m9 = LinearRegression().fit(X9, y9)
p9 = m9.predict(X9)
res9 = y9 - p9
print(f"limit = {m9.intercept_:.2f} + {m9.coef_[0]:.4f} * income")
print(f"sum_resid~0: {abs(res9.sum()) < 1e-10}, RMSE={root_mean_squared_error(y9, p9):.3f}, R2={r2_score(y9, p9):.4f}")
pred_120 = m9.predict(pd.DataFrame({"income_k": [120]}))[0]
print(f"pred(income=120k)={pred_120:.2f}k")`,
    expectedOutput: `limit = -2.72 + 0.3659 * income
sum_resid~0: True, RMSE=0.695, R2=0.9970
pred(income=120k)=41.19k`,
    keyTakeaway: 'Always verify residuals sum to zero and avoid interpreting the intercept when x = 0 lies outside your data.',
  },
  {
    id: 'rwt-m5-2',
    taskNumber: 10,
    moduleId: 'module-5',
    moduleNumber: 5,
    moduleTitle: 'Linear Regression and Model Building',
    domain: 'E-Commerce',
    difficulty: 'Advanced',
    estimatedMinutes: 25,
    title: 'E-Commerce Delivery Time sklearn Pipeline',
    subtitle: 'Build a leakage-proof StandardScaler + Ridge Pipeline and score unseen orders.',
    topicTags: ['Pipeline', 'StandardScaler', 'Ridge', 'Train-Test Split'],
    scenario:
      'An e-commerce logistics team wants to predict delivery duration (minutes) from distance, basket size, and traffic index. Chain StandardScaler + Ridge inside a single sklearn Pipeline so test statistics never leak into training.',
    datasetFilename: 'delivery_times_m5.csv',
    datasetRows: 12,
    datasetColumns: ['distance_km', 'items', 'traffic_idx', 'delivery_min'],
    datasetCsv: `distance_km,items,traffic_idx,delivery_min
2.0,1,3,18
3.5,2,4,25
5.0,3,6,36
6.5,2,5,38
8.0,4,7,51
9.5,3,8,55
11.0,5,6,59
12.5,4,9,68
14.0,6,8,74
15.5,5,9,80
4.0,2,2,24
7.0,3,4,39`,
    guidedSteps: [
      'Split features X and target y with train_test_split(test_size=0.25, random_state=42).',
      'Construct make_pipeline(StandardScaler(), Ridge(alpha=0.5)).',
      'Call pipe.fit(X_tr, y_tr) and predict on the held-out X_te.',
      'Score MAE, RMSE, and R² on the unseen test predictions.',
    ],
    starterCode: `import io
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

csv_data = """distance_km,items,traffic_idx,delivery_min
2.0,1,3,18
3.5,2,4,25
5.0,3,6,36
6.5,2,5,38
8.0,4,7,51
9.5,3,8,55
11.0,5,6,59
12.5,4,9,68
14.0,6,8,74
15.5,5,9,80
4.0,2,2,24
7.0,3,4,39"""

df = pd.read_csv(io.StringIO(csv_data))
# TODO: split, build Pipeline(StandardScaler, Ridge(0.5)), fit, evaluate`,
    checkpoints: [
      {
        label: 'Pipeline Steps',
        expectedValue: "['standardscaler', 'ridge']",
        meaning: 'StandardScaler learns mean/std strictly on X_tr inside .fit(), protecting test evaluation from data leakage.',
      },
      {
        label: 'Unseen Test Error',
        expectedValue: 'MAE=1.14 min, RMSE=1.36 min, R²=0.9976',
        meaning: 'Predictions land within ~1.4 minutes of actual delivery times across short, medium, and long unseen orders.',
      },
    ],
    solutionCode: `import io
import numpy as np
import pandas as pd
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

csv_data = """distance_km,items,traffic_idx,delivery_min
2.0,1,3,18
3.5,2,4,25
5.0,3,6,36
6.5,2,5,38
8.0,4,7,51
9.5,3,8,55
11.0,5,6,59
12.5,4,9,68
14.0,6,8,74
15.5,5,9,80
4.0,2,2,24
7.0,3,4,39"""

df = pd.read_csv(io.StringIO(csv_data))
X10 = df[["distance_km", "items", "traffic_idx"]]
y10 = df["delivery_min"]
X_tr, X_te, y_tr, y_te = train_test_split(X10, y10, test_size=0.25, random_state=42)
pipe = make_pipeline(StandardScaler(), Ridge(alpha=0.5))
pipe.fit(X_tr, y_tr)
preds = pipe.predict(X_te)
print("steps:", list(pipe.named_steps.keys()))
print("actual:", y_te.tolist(), "pred:", np.round(preds, 2).tolist())
print(f"MAE={mean_absolute_error(y_te, preds):.2f} min, RMSE={root_mean_squared_error(y_te, preds):.2f} min, R2={r2_score(y_te, preds):.4f}")`,
    expectedOutput: `steps: ['standardscaler', 'ridge']
actual: [24, 80, 18] pred: [23.04, 77.87, 17.67]
MAE=1.14 min, RMSE=1.36 min, R2=0.9976`,
    keyTakeaway: 'Bundling StandardScaler + Ridge in one Pipeline eliminates leakage during training, CV, and deployment.',
  },
];
