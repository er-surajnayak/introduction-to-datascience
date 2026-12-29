'use client';

/**
 * Topic 5.6 Visuals — Introduction to Scikit-Learn Estimators (10 animated blocks).
 * Every block shows live cause → effect using framer-motion.
 */
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ActionBtn,
  Bar,
  BtnRow,
  C,
  Note,
  Panel,
  StatCard,
  Swap,
  spring,
} from './ui';

/* 1. Sklearn API Lifecycle */
export function SklearnApiLifecycleLab() {
  const steps = [
    { name: '1. Import', code: 'from sklearn.linear_model import LinearRegression', state: 'Class loaded', color: C.cyan },
    { name: '2. Instantiate', code: 'model = LinearRegression()', state: 'Unfitted (no coef_)', color: C.blue },
    { name: '3. .fit(X, y)', code: 'model.fit(X_train, y_train)', state: 'Fitted! coef_ & intercept_ set', color: C.emerald },
    { name: '4. .predict() / .score()', code: 'model.predict(X_test); model.score(X_test, y_test)', state: 'Inference & R² ready', color: C.purple },
  ];
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setIdx((i) => {
        if (i >= 3) { setPlaying(false); return 3; }
        return i + 1;
      });
    }, 950);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <Panel tag="5.6.1 • Core API" tagType="cyan" title="The Universal 4-Step Scikit-Learn Estimator Lifecycle" intro="Every estimator in sklearn—LinearRegression, Ridge, RandomForest—obeys this exact 4-step pattern.">
      <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <ActionBtn label={playing ? 'Pause' : 'Play Lifecycle'} onClick={() => { if (!playing && idx >= 3) setIdx(0); setPlaying((p) => !p); }} active={playing} />
        <ActionBtn label="Next Step" onClick={() => setIdx((i) => (i + 1) % 4)} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, marginBottom: 10 }}>
        {steps.map((s, i) => (
          <motion.button key={s.name} onClick={() => setIdx(i)} animate={{ scale: i === idx ? 1.03 : 1, borderColor: i === idx ? s.color : C.border }} transition={spring}
            style={{ textAlign: 'left', padding: '0.65rem 0.8rem', borderRadius: 6, background: C.layer, border: `2px solid ${i === idx ? s.color : C.border}`, cursor: 'pointer', color: C.text }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: s.color }}>{s.name}</div>
            <div style={{ fontSize: '0.7rem', color: C.muted, marginTop: 2 }}>{s.state}</div>
          </motion.button>
        ))}
      </div>
      <Swap k={idx}>
        <div style={{ background: C.layer, padding: '0.7rem 0.9rem', borderRadius: 6, fontFamily: C.mono, fontSize: '0.82rem', color: steps[idx].color }}>
          {steps[idx].code}
        </div>
      </Swap>
    </Panel>
  );
}

/* 2. X/y Shape Validator */
export function XyShapeValidatorLab() {
  const [valid, setValid] = useState(true);
  return (
    <Panel tag="5.6.2 • Shape Rules" tagType="warm-gray" title="Why Scikit-Learn Demands 2D Feature Matrix X: (n_samples, n_features)" intro="Toggle between passing a 1D Series (classic ValueError!) and a 2D matrix.">
      <BtnRow options={[{ v: '1d', label: 'X = [1, 2, 3, 4]  (1D ❌)' }, { v: '2d', label: 'X = [[1],[2],[3],[4]]  (2D ✅)' }]} value={valid ? '2d' : '1d'} onPick={(v) => setValid(v === '2d')} accent={valid ? C.emerald : C.amber} />
      <Swap k={valid ? '2d' : '1d'}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          <StatCard label="X.shape" value={valid ? '(4, 1)' : '(4,)'} sub={valid ? '2D matrix accepted!' : 'ValueError: Expected 2D array'} color={valid ? C.emerald : C.amber} />
          <StatCard label="y.shape" value="(4,)" sub="1D target vector accepted" color={C.cyan} />
        </div>
        <Note color={valid ? C.emerald : C.amber}>
          {valid ? 'Fix worked: df[["hours"]] (double brackets) or arr.reshape(-1, 1) guarantees 2D shape.' : 'Use df[["hours"]] (double brackets) instead of df["hours"] so sklearn sees 1 feature column.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* 3. fit_transform vs transform */
export function FitTransformVsTransformLab() {
  const [mode, setMode] = useState<'correct' | 'wrong'>('correct');
  return (
    <Panel tag="5.6.3 • Leakage Prevention" tagType="teal" title=".fit_transform(X_train) vs. .transform(X_test)" intro="Never call .fit() on test data! Reuse the training mean and standard deviation.">
      <BtnRow options={[{ v: 'correct', label: 'Train: fit_transform • Test: transform ✓' }, { v: 'wrong', label: 'Test: fit_transform ⚠ (Leak!)' }]} value={mode} onPick={setMode} accent={mode === 'correct' ? C.emerald : C.amber} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
        <div style={{ background: C.layer, padding: '0.85rem', borderRadius: 6, borderLeft: `4px solid ${C.cyan}` }}>
          <div style={{ fontWeight: 700, fontSize: '0.82rem', color: C.cyan }}>Training Set</div>
          <code style={{ fontSize: '0.76rem', fontFamily: C.mono, color: C.text }}>scaler.fit_transform(X_train)</code>
          <div style={{ fontSize: '0.74rem', color: C.muted, marginTop: 4 }}>Learns μ_train, σ_train AND scales train.</div>
        </div>
        <div style={{ background: C.layer, padding: '0.85rem', borderRadius: 6, borderLeft: `4px solid ${mode === 'correct' ? C.emerald : C.amber}` }}>
          <div style={{ fontWeight: 700, fontSize: '0.82rem', color: mode === 'correct' ? C.emerald : C.amber }}>Test Set</div>
          <code style={{ fontSize: '0.76rem', fontFamily: C.mono, color: C.text }}>
            {mode === 'correct' ? 'scaler.transform(X_test)' : 'scaler.fit_transform(X_test)  # WRONG!'}
          </code>
          <div style={{ fontSize: '0.74rem', color: C.muted, marginTop: 4 }}>
            {mode === 'correct' ? 'Applies training μ, σ cleanly without peeking.' : 'Shifts test onto a DIFFERENT coordinate scale!'}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* 4. Pipeline Assembler Lab */
export function PipelineAssemblerLab() {
  const blocks = [
    { name: 'SimpleImputer', desc: 'Fills NaN with train median', color: C.cyan },
    { name: 'StandardScaler', desc: 'Zero-mean, unit-variance', color: C.teal },
    { name: 'PolynomialFeatures', desc: 'Adds x² interaction terms', color: C.purple },
    { name: 'Ridge(alpha=1.0)', desc: 'Fits regularized weights', color: C.emerald },
  ];
  const [stage, setStage] = useState(3);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setStage((s) => {
        if (s >= 3) { setPlaying(false); return 3; }
        return s + 1;
      });
    }, 750);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <Panel tag="5.6.4 • Animated Pipeline" tagType="purple" title="Assemble a Leakage-Proof sklearn Pipeline" intro="Hit Play Assembly to watch raw data flow left-to-right through every chained transformer into the estimator.">
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <ActionBtn label={playing ? 'Pause' : 'Play Data Flow'} onClick={() => { if (!playing && stage >= 3) setStage(0); setPlaying((p) => !p); }} active={playing} accent={C.purple} />
        <ActionBtn label="Step" onClick={() => setStage((s) => (s + 1) % 4)} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
        {blocks.map((b, i) => {
          const lit = i <= stage;
          return (
            <motion.div key={b.name} onClick={() => setStage(i)} animate={{ opacity: lit ? 1 : 0.32, y: lit ? 0 : 4 }} transition={spring}
              style={{ cursor: 'pointer', background: C.layer, borderRadius: 8, padding: '0.75rem', border: `2px solid ${i === stage ? b.color : lit ? C.border : 'transparent'}` }}>
              <div style={{ fontSize: '0.68rem', fontFamily: C.mono, color: b.color }}>STEP {i + 1}</div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: C.text, marginTop: 2 }}>{b.name}</div>
              <div style={{ fontSize: '0.72rem', color: C.muted, marginTop: 2 }}>{b.desc}</div>
            </motion.div>
          );
        })}
      </div>
    </Panel>
  );
}

/* 5. ColumnTransformer Router */
export function ColumnTransformerRouterLab() {
  const [branch, setBranch] = useState<'num' | 'cat'>('num');
  return (
    <Panel tag="5.6.5 • Column Routing" tagType="blue" title="ColumnTransformer: Route Numeric & Categorical Columns Separately" intro="Real tables mix numbers and text categories. Click a branch to trace how sklearn processes them in parallel.">
      <BtnRow options={[{ v: 'num', label: 'Numeric: [sqft, age]' }, { v: 'cat', label: 'Categorical: [city]' }]} value={branch} onPick={setBranch} accent={branch === 'num' ? C.cyan : C.purple} />
      <Swap k={branch}>
        <div style={{ background: C.layer, padding: '0.85rem 1rem', borderRadius: 8, borderLeft: `4px solid ${branch === 'num' ? C.cyan : C.purple}`, fontFamily: C.mono, fontSize: '0.8rem', color: C.text }}>
          {branch === 'num'
            ? '["sqft", "age"]  →  SimpleImputer(strategy="median")  →  StandardScaler()  →  2 scaled cols'
            : '["city"]  →  OneHotEncoder(handle_unknown="ignore")  →  [is_Blr, is_Delhi, is_Pune]'}
        </div>
        <Note>Output merges horizontally into one clean numeric matrix ready for <code>Ridge()</code>.</Note>
      </Swap>
    </Panel>
  );
}

/* 6. Estimator Swap Lab */
export function EstimatorSwapLab() {
  const [est, setEst] = useState<'ols' | 'ridge' | 'lasso'>('ridge');
  const map = {
    ols: { cls: 'LinearRegression()', penalty: 'None', sparsity: 0, note: 'Unbiased on clean low-p data; unstable when features correlate.', color: C.cyan },
    ridge: { cls: 'Ridge(alpha=1.0)', penalty: 'L2: α·Σw²', sparsity: 10, note: 'Shrinks all weights smoothly toward 0 — great for multicollinearity.', color: C.teal },
    lasso: { cls: 'Lasso(alpha=0.5)', penalty: 'L1: α·Σ|w|', sparsity: 65, note: 'Drives weak weights to EXACTLY 0 — automatic feature selection!', color: C.purple },
  }[est];

  return (
    <Panel tag="5.6.6 • Drop-In Swap" tagType="teal" title="Hot-Swap Estimators Without Changing One Line of Boilerplate" intro="Same .fit(X, y) and .predict(X) interface across completely different algorithms.">
      <BtnRow options={[{ v: 'ols', label: 'LinearRegression' }, { v: 'ridge', label: 'Ridge (L2)' }, { v: 'lasso', label: 'Lasso (L1)' }]} value={est} onPick={setEst} accent={map.color} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 8, marginBottom: 8 }}>
        <StatCard label="Estimator" value={map.cls} color={map.color} />
        <StatCard label="Penalty" value={map.penalty} color={C.amber} />
      </div>
      <Bar label="Exact-zero weights (sparsity)" pct={map.sparsity} color={map.color} display={`${map.sparsity}%`} />
      <Note color={map.color}>{map.note}</Note>
    </Panel>
  );
}

/* 7. Hyperparameter GridSearchCV Heatmap */
export function HyperparameterGridExplorer() {
  const degs = [1, 2, 3];
  const alphas = [0.1, 1.0, 10.0];
  // Verified RMSE structure anchored on our 5.6 EX3 GridSearchCV run (best deg=2, alpha=0.1 -> 0.906)
  const scores = [
    [1.32, 1.35, 1.62],
    [0.91, 1.04, 1.48],
    [0.98, 1.09, 1.44],
  ];
  const [cursor, setCursor] = useState(3);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setCursor((c) => {
        if (c >= 8) { setPlaying(false); return 8; }
        return c + 1;
      });
    }, 450);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <Panel tag="5.6.7 • GridSearchCV" tagType="green" title="3×3 Hyperparameter Search (degree × alpha)" intro="Hit Play Search to watch GridSearchCV evaluate every cell via 5-fold CV and crown best_params_.">
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <ActionBtn label={playing ? 'Pause' : 'Play Grid Search'} onClick={() => { if (!playing && cursor >= 8) setCursor(0); setPlaying((p) => !p); }} active={playing} accent={C.emerald} />
        <ActionBtn label="Show All" onClick={() => { setPlaying(false); setCursor(8); }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '72px repeat(3, minmax(0, 1fr))', gap: 6, fontFamily: C.mono, fontSize: '0.78rem' }}>
        <div />
        {alphas.map((a) => <div key={a} style={{ textAlign: 'center', color: C.muted }}>α={a}</div>)}
        {degs.map((d, r) => (
          <React.Fragment key={d}>
            <div style={{ display: 'flex', alignItems: 'center', color: C.muted }}>deg={d}</div>
            {alphas.map((_, c) => {
              const idx = r * 3 + c;
              const best = r === 1 && c === 0;
              const done = idx <= cursor;
              return (
                <motion.button key={c} onClick={() => setCursor(idx)} animate={{ scale: idx === cursor ? 1.05 : 1, opacity: done ? 1 : 0.25 }} transition={spring}
                  style={{ padding: '0.6rem', borderRadius: 6, cursor: 'pointer', border: `2px solid ${best && done ? C.emerald : C.border}`, background: best && done ? 'rgba(36, 161, 72, 0.25)' : C.layer, color: best && done ? C.emerald : C.text, fontWeight: best ? 700 : 400 }}>
                  {scores[r][c].toFixed(2)}{best && done ? ' ★' : ''}
                </motion.button>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </Panel>
  );
}

/* 8. Model Persistence Flow */
export function ModelPersistenceFlowLab() {
  const [bundle, setBundle] = useState<'pipe' | 'bare'>('pipe');
  return (
    <Panel tag="5.6.8 • Deployment" tagType="cyan" title="Save the Whole Pipeline with joblib — Not Just the Bare Model" intro="Compare shipping an unscaled bare model vs shipping the full preprocessing + estimator artifact.">
      <BtnRow options={[{ v: 'pipe', label: 'joblib.dump(full_pipeline) ✓' }, { v: 'bare', label: 'joblib.dump(ridge_only) ⚠' }]} value={bundle} onPick={setBundle} accent={bundle === 'pipe' ? C.emerald : C.amber} />
      <Note color={bundle === 'pipe' ? C.emerald : C.amber}>
        {bundle === 'pipe'
          ? 'Production sends raw DataFrame → Pipeline imputes, scales, one-hot encodes & predicts identically to training.'
          : 'Danger: production must manually recreate identical scalers & column order — one drift silently corrupts predictions!'}
      </Note>
    </Panel>
  );
}

/* 9. Scoring Metrics Negation */
export function ScoringMetricsSwitchLab() {
  const [metric, setMetric] = useState<'r2' | 'mse' | 'rmse'>('rmse');
  const info = {
    r2: { str: "scoring='r2'", val: '+0.985', note: 'Higher is better natively → no minus sign needed.' },
    mse: { str: "scoring='neg_mean_squared_error'", val: '−0.821', note: 'Sklearn always MAXIMIZES scores, so loss metrics are negated!' },
    rmse: { str: "scoring='neg_root_mean_squared_error'", val: '−0.906', note: 'Multiply by −1 to recover true RMSE = +0.906.' },
  }[metric];

  return (
    <Panel tag="5.6.9 • Scoring Convention" tagType="purple" title="Why cross_val_score Uses neg_root_mean_squared_error" intro="Toggle scoring= strings to understand sklearn's 'higher is always better' convention.">
      <BtnRow options={[{ v: 'r2', label: 'r2' }, { v: 'mse', label: 'neg_mse' }, { v: 'rmse', label: 'neg_rmse' }]} value={metric} onPick={setMetric} accent={C.purple} />
      <StatCard label={info.str} value={info.val} sub={info.note} color={C.purple} />
    </Panel>
  );
}

/* 10. Estimator Cheat-Sheet */
export function SklearnEstimatorCheatSheet() {
  const [tab, setTab] = useState<'transformer' | 'estimator' | 'attr'>('attr');
  const content = {
    transformer: 'Transformers implement .fit(X), .transform(X), and .fit_transform(X). Examples: SimpleImputer, StandardScaler, OneHotEncoder.',
    estimator: 'Predictors/Estimators implement .fit(X, y), .predict(X), and .score(X, y). Examples: LinearRegression, Ridge, Lasso.',
    attr: 'Trailing underscore (_) marks LEARNED attributes created during .fit(): coef_, intercept_, mean_, scale_, best_params_, best_score_.',
  }[tab];
  return (
    <Panel tag="5.6.10 • Exam Cheat-Sheet" tagType="green" title="Scikit-Learn Naming Conventions & API Cheat-Sheet" intro="Quick visual recap before the 10-question quiz.">
      <BtnRow options={[{ v: 'attr', label: 'Learned Attributes (_)' }, { v: 'transformer', label: 'Transformers' }, { v: 'estimator', label: 'Estimators' }]} value={tab} onPick={setTab} accent={C.emerald} />
      <Swap k={tab}><Note color={C.emerald}>{content}</Note></Swap>
    </Panel>
  );
}
