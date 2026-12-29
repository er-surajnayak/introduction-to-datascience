'use client';

/**
 * Topic 5.5 Visuals — Prediction, Residuals & Interpretation (10 animated blocks).
 * Every block shows live cause → effect using framer-motion.
 */
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ActionBtn,
  Bar,
  BtnRow,
  C,
  Note,
  Panel,
  SliderRow,
  StatCard,
  Swap,
  fitSimpleOLS,
  mae,
  mean,
  r2Score,
  rmse,
  scaleLin,
  spring,
} from './ui';

const HOURS = [1, 2, 3, 4, 5, 6, 7, 8];
const MARKS = [48, 55, 61, 66, 74, 79, 86, 92];
const OLS = fitSimpleOLS(HOURS, MARKS); // 42.00 + 6.25 * hours

/* 1. Prediction Line Builder */
export function PredictionLineBuilder() {
  const [xInput, setXInput] = useState(5);
  const yHat = OLS.intercept + OLS.slope * xInput;
  const mapX = (x: number) => scaleLin(x, 0.5, 8.5, 48, 640);
  const mapY = (y: number) => scaleLin(y, 40, 100, 185, 18);

  return (
    <Panel
      tag="5.5.1 • Live Projection"
      tagType="cyan"
      title="Plug x Into ŷ = β₀ + β₁x: Watch the Prediction Drop"
      intro="Slide weekly study hours x to project vertically up to the fitted regression line and horizontally to the predicted mark ŷ."
      badge={`ŷ = 42.00 + 6.25(${xInput.toFixed(1)}) = ${yHat.toFixed(2)}`}
    >
      <SliderRow label="Study Hours (x)" value={xInput} min={1} max={8} step={0.5} onChange={setXInput} fmt={(v) => `${v.toFixed(1)} hrs`} />
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem' }}>
        <svg viewBox="0 0 680 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={mapX(0.5)} y1={mapY(OLS.intercept + OLS.slope * 0.5)} x2={mapX(8.5)} y2={mapY(OLS.intercept + OLS.slope * 8.5)} stroke={C.teal} strokeWidth="2.6" />
          <motion.line x1={mapX(xInput)} x2={mapX(xInput)} y1={185} y2={mapY(yHat)} stroke={C.amber} strokeWidth="2" strokeDasharray="5 4" animate={{ x1: mapX(xInput), x2: mapX(xInput), y2: mapY(yHat) }} transition={spring} />
          <motion.line x1={48} x2={mapX(xInput)} y1={mapY(yHat)} y2={mapY(yHat)} stroke={C.amber} strokeWidth="2" strokeDasharray="5 4" animate={{ x2: mapX(xInput), y1: mapY(yHat), y2: mapY(yHat) }} transition={spring} />
          <motion.circle r={6.5} fill={C.amber} stroke="#0b1220" strokeWidth="1.5" animate={{ cx: mapX(xInput), cy: mapY(yHat) }} transition={spring} />
          {HOURS.map((h, i) => <circle key={h} cx={mapX(h)} cy={mapY(MARKS[i])} r={4} fill={C.cyan} opacity="0.7" />)}
        </svg>
      </div>
    </Panel>
  );
}

/* 2. Residual Anatomy Visualizer */
export function ResidualAnatomyVisualizer() {
  const [selected, setSelected] = useState(3);
  const preds = HOURS.map((h) => OLS.intercept + OLS.slope * h);
  const resids = MARKS.map((m, i) => m - preds[i]);
  const mapX = (x: number) => scaleLin(x, 0.5, 8.5, 48, 640);
  const mapY = (y: number) => scaleLin(y, 40, 100, 185, 18);

  return (
    <Panel
      tag="5.5.2 • Residuals"
      tagType="teal"
      title="Residual Segments: eᵢ = yᵢ − ŷᵢ (Always Sum to Zero!)"
      intro="Click any student dot to inspect its signed error. Teal bars lie above the line (+); amber bars lie below (−)."
      badge={`Σeᵢ = ${resids.reduce((s, v) => s + v, 0).toExponential(1)}`}
    >
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem', marginBottom: 8 }}>
        <svg viewBox="0 0 680 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={mapX(0.5)} y1={mapY(OLS.intercept + OLS.slope * 0.5)} x2={mapX(8.5)} y2={mapY(OLS.intercept + OLS.slope * 8.5)} stroke={C.cyan} strokeWidth="2.2" />
          {HOURS.map((h, i) => (
            <g key={h} style={{ cursor: 'pointer' }} onClick={() => setSelected(i)}>
              <line x1={mapX(h)} y1={mapY(preds[i])} x2={mapX(h)} y2={mapY(MARKS[i])} stroke={resids[i] >= 0 ? C.emerald : C.amber} strokeWidth={i === selected ? 4.5 : 2.5} />
              <circle cx={mapX(h)} cy={mapY(MARKS[i])} r={i === selected ? 7 : 4.8} fill={i === selected ? C.purple : C.cyan} stroke="#0b1220" strokeWidth="1.2" />
            </g>
          ))}
        </svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 8 }}>
        <StatCard label="Actual (y)" value={`${MARKS[selected]}`} color={C.cyan} />
        <StatCard label="Predicted (ŷ)" value={preds[selected].toFixed(2)} color={C.teal} />
        <StatCard label="Residual (y−ŷ)" value={`${resids[selected] >= 0 ? '+' : ''}${resids[selected].toFixed(2)}`} color={resids[selected] >= 0 ? C.emerald : C.amber} />
      </div>
    </Panel>
  );
}

/* 3. Residual Morph Gallery */
export function ResidualMorphGallery() {
  const [pattern, setPattern] = useState<'ideal' | 'curve' | 'funnel' | 'outlier'>('ideal');
  const xs = Array.from({ length: 18 }, (_, i) => i + 1);
  const ys = useMemo(() => {
    const base = [0.2, -0.3, 0.4, -0.1, -0.4, 0.3, 0.1, -0.3, 0.5, -0.2, -0.4, 0.2, 0.3, -0.5, 0.2, -0.2, 0.4, -0.1];
    if (pattern === 'ideal') return base.map((v) => v * 1.4);
    if (pattern === 'curve') return xs.map((x, i) => 0.06 * (x - 9.5) ** 2 - 1.6 + base[i] * 0.4);
    if (pattern === 'funnel') return xs.map((x, i) => base[i] * (0.28 * x));
    return base.map((v, i) => (i === 15 ? 2.6 : v * 0.8));
  }, [pattern]);

  const meta = {
    ideal: { title: 'Ideal: Random Band Around Zero', fix: 'Linearity & equal variance hold — trust the OLS fit!', color: C.emerald },
    curve: { title: 'Curved U-Shape (Nonlinear Signal Left Behind)', fix: 'Add polynomial term (x²) or transform predictor/target.', color: C.amber },
    funnel: { title: 'Funnel / Cone (Heteroscedasticity)', fix: 'Variance grows with ŷ — apply log(y) or weighted least squares.', color: C.purple },
    outlier: { title: 'Extreme Outlier Spike', fix: 'Investigate data error or use robust regression (Huber).', color: C.cyan },
  }[pattern];

  return (
    <Panel
      tag="5.5.3 • Morphing Diagnostics"
      tagType="purple"
      title="Residuals vs. Fitted Plot: Morph Between 4 Classic Patterns"
      intro="Watch the same 18 residual dots spring into shape to diagnose violations instantly."
    >
      <BtnRow
        options={[
          { v: 'ideal', label: 'Ideal Band' },
          { v: 'curve', label: 'Curved (Nonlinear)' },
          { v: 'funnel', label: 'Funnel (Spread)' },
          { v: 'outlier', label: 'Outlier Spike' },
        ]}
        value={pattern}
        onPick={setPattern}
        accent={meta.color}
      />
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem' }}>
        <svg viewBox="0 0 680 185" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={40} y1={95} x2={650} y2={95} stroke={C.muted} strokeDasharray="5 4" />
          {xs.map((x, i) => (
            <motion.circle
              key={x}
              cx={scaleLin(x, 1, 18, 50, 640)}
              r={i === 15 && pattern === 'outlier' ? 7 : 5}
              fill={i === 15 && pattern === 'outlier' ? C.amber : meta.color}
              animate={{ cy: scaleLin(ys[i], -3.2, 3.2, 170, 20) }}
              transition={spring}
            />
          ))}
        </svg>
      </div>
      <Note color={meta.color}><strong>{meta.title}:</strong> {meta.fix}</Note>
    </Panel>
  );
}

/* 4. Normality Q-Q Plot Lab */
export function NormalityQQPlotLab() {
  const [shape, setShape] = useState<'normal' | 'skewed' | 'heavy'>('normal');
  const theo = [-1.8, -1.3, -0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9, 1.3, 1.8];
  const sample =
    shape === 'normal'
      ? [-1.75, -1.2, -0.95, -0.55, -0.32, 0.04, 0.25, 0.63, 0.88, 1.32, 1.72]
      : shape === 'skewed'
      ? [-1.1, -0.95, -0.8, -0.62, -0.4, -0.1, 0.25, 0.72, 1.25, 1.9, 2.75]
      : [-2.6, -1.65, -0.9, -0.55, -0.25, 0.0, 0.25, 0.55, 0.95, 1.7, 2.7];
  const map = (v: number) => scaleLin(v, -3, 3, 28, 172);

  return (
    <Panel tag="5.5.4 • Q-Q Check" tagType="blue" title="Residual Normality: Animated Q–Q Plot" intro="Points hugging the 45° diagonal confirm Normal errors (valid p-values & intervals).">
      <BtnRow
        options={[
          { v: 'normal', label: 'Normal ✓' },
          { v: 'skewed', label: 'Right-Skewed' },
          { v: 'heavy', label: 'Heavy Tails' },
        ]}
        value={shape}
        onPick={setShape}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, alignItems: 'center' }}>
        <svg viewBox="0 0 200 200" style={{ width: '100%', maxWidth: 210, margin: '0 auto', display: 'block', background: C.layer, borderRadius: 8, border: `1px solid ${C.border}` }}>
          <line x1={28} y1={172} x2={172} y2={28} stroke={C.emerald} strokeDasharray="4 4" strokeWidth="1.8" />
          {theo.map((t, i) => (
            <motion.circle key={i} cx={map(t)} r={4.8} fill={shape === 'normal' ? C.cyan : C.amber} animate={{ cy: map(sample[i]) }} transition={spring} />
          ))}
        </svg>
        <Note color={shape === 'normal' ? C.emerald : C.amber}>
          {shape === 'normal'
            ? 'Residuals fall right along the diagonal — inference & confidence intervals are trustworthy.'
            : shape === 'skewed'
            ? 'Upward bend on the right indicates right-skewed errors — try log(y) transformation.'
            : 'S-curve at both ends means extreme heavy tails — watch out for outlier influence.'}
        </Note>
      </div>
    </Panel>
  );
}

/* 5. Leverage & Outlier Lab */
export function LeverageAndOutlierLab() {
  const [ox, setOx] = useState(11);
  const [oy, setOy] = useState(60);
  const xsBase = [1, 2, 3, 4, 5, 6];
  const ysBase = [48, 55, 61, 66, 74, 79];

  const base = fitSimpleOLS(xsBase, ysBase);
  const withOut = fitSimpleOLS([...xsBase, ox], [...ysBase, oy]);
  const mapX = (x: number) => scaleLin(x, 0, 13, 44, 650);
  const mapY = (y: number) => scaleLin(y, 35, 115, 185, 18);

  return (
    <Panel
      tag="5.5.5 • High Leverage"
      tagType="warm-gray"
      title="How One Far-Away Point Tilts the Entire Line"
      intro="Move the amber outlier horizontally (leverage) and vertically to see how strongly it hijacks the OLS slope."
      badge={`Δslope = ${(withOut.slope - base.slope).toFixed(2)}`}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        <SliderRow label="Outlier X (Leverage)" value={ox} min={2} max={12} step={0.5} onChange={setOx} accent={C.amber} />
        <SliderRow label="Outlier Y (Value)" value={oy} min={40} max={110} step={2} onChange={setOy} accent={C.amber} />
      </div>
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem' }}>
        <svg viewBox="0 0 680 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={mapX(0)} y1={mapY(base.intercept)} x2={mapX(13)} y2={mapY(base.intercept + base.slope * 13)} stroke={C.teal} strokeWidth="2" strokeDasharray="5 4" />
          <motion.line stroke={C.amber} strokeWidth="2.8" animate={{ x1: mapX(0), y1: mapY(withOut.intercept), x2: mapX(13), y2: mapY(withOut.intercept + withOut.slope * 13) }} transition={spring} />
          {xsBase.map((x, i) => <circle key={x} cx={mapX(x)} cy={mapY(ysBase[i])} r={4.5} fill={C.cyan} />)}
          <motion.circle r={7} fill={C.amber} stroke="#0b1220" strokeWidth="1.5" animate={{ cx: mapX(ox), cy: mapY(oy) }} transition={spring} />
        </svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8, marginTop: 8 }}>
        <StatCard label="Original Slope" value={base.slope.toFixed(2)} color={C.teal} />
        <StatCard label="Tilted Slope" value={withOut.slope.toFixed(2)} color={C.amber} />
      </div>
    </Panel>
  );
}

/* 6. R-Squared Decomposition */
export function RSquaredDecompositionLab() {
  const [mode, setMode] = useState<'baseline' | 'model'>('model');
  const yBar = mean(MARKS);
  const preds = HOURS.map((h) => OLS.intercept + OLS.slope * h);
  const tss = MARKS.reduce((s, y) => s + (y - yBar) ** 2, 0);
  const rss = MARKS.reduce((s, y, i) => s + (y - preds[i]) ** 2, 0);
  const r2 = 1 - rss / tss;
  const mapX = (x: number) => scaleLin(x, 0.5, 8.5, 48, 640);
  const mapY = (y: number) => scaleLin(y, 40, 100, 180, 16);

  return (
    <Panel tag="5.5.6 • Variance Explained" tagType="green" title="R² = 1 − RSS / TSS: Compare Against the Mean Baseline" intro="Toggle Baseline (predicting average ȳ) vs Fitted Line to visualize why R² reaches 0.9986." badge={`R² = ${r2.toFixed(4)}`}>
      <BtnRow options={[{ v: 'baseline', label: 'Baseline ȳ (TSS)' }, { v: 'model', label: 'Fitted Line (RSS)' }]} value={mode} onPick={setMode} accent={mode === 'model' ? C.emerald : C.amber} />
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem', marginBottom: 8 }}>
        <svg viewBox="0 0 680 195" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <motion.line stroke={mode === 'model' ? C.emerald : C.amber} strokeWidth="2.5" animate={{ x1: mapX(0.5), x2: mapX(8.5), y1: mapY(mode === 'model' ? OLS.intercept + OLS.slope * 0.5 : yBar), y2: mapY(mode === 'model' ? OLS.intercept + OLS.slope * 8.5 : yBar) }} transition={spring} />
          {HOURS.map((h, i) => (
            <g key={h}>
              <motion.line x1={mapX(h)} x2={mapX(h)} stroke={mode === 'model' ? C.emerald : C.amber} strokeWidth="2.5" animate={{ y1: mapY(mode === 'model' ? preds[i] : yBar), y2: mapY(MARKS[i]) }} transition={spring} />
              <circle cx={mapX(h)} cy={mapY(MARKS[i])} r={4.8} fill={C.cyan} />
            </g>
          ))}
        </svg>
      </div>
      <Bar label={`TSS (Total variance around ȳ)`} pct={100} color={C.amber} display={tss.toFixed(1)} />
      <Bar label={`RSS (Remaining error after model)`} pct={(rss / tss) * 100} color={C.emerald} display={rss.toFixed(2)} />
    </Panel>
  );
}

/* 7. Adjusted R2 Penalty Lab */
export function AdjRSquaredPenaltyLab() {
  const [p, setP] = useState(1);
  // Exact verified values from our Python run (n=25, seed=42)
  const pts = [
    { p: 1, r2: 0.9633, adj: 0.9617 },
    { p: 3, r2: 0.9634, adj: 0.9582 },
    { p: 6, r2: 0.9690, adj: 0.9586 },
    { p: 11, r2: 0.9790, adj: 0.9613 },
  ];
  const cur = pts.find((x) => x.p === p) ?? pts[0];

  return (
    <Panel tag="5.5.7 • Junk Feature Penalty" tagType="teal" title="R² Always Creeps Up; Adjusted R² Punishes Noise Features" intro="Add pure random noise columns (real Python run, n = 25). Watch R² climb while Adjusted R² stays below p = 1.">
      <BtnRow options={pts.map((x) => ({ v: x.p, label: `p = ${x.p} (${x.p - 1} noise)` }))} value={p} onPick={setP} accent={C.teal} />
      <Bar label="Plain R² (never drops!)" pct={(cur.r2 - 0.94) * 2000} color={C.amber} display={cur.r2.toFixed(4)} />
      <Bar label="Adjusted R² (penalizes useless p)" pct={(cur.adj - 0.94) * 2000} color={C.emerald} display={cur.adj.toFixed(4)} />
      <Note>Formula: <code>Adj R² = 1 − (1 − R²) · (n − 1) / (n − p − 1)</code></Note>
    </Panel>
  );
}

/* 8. Multiple Regression Coefficient Interpreter */
export function CoefficientInterpreterLab() {
  const [sqft, setSqft] = useState(1500);
  const [beds, setBeds] = useState(3);
  const [age, setAge] = useState(8);
  // Verified Python coefficients from 5.5 EX3
  const c0 = 15.85, cSq = 0.0315, cBed = 4.9895, cAge = -0.6590;
  const price = c0 + cSq * sqft + cBed * beds + cAge * age;

  return (
    <Panel tag="5.5.8 • Ceteris Paribus" tagType="cyan" title="House Price Breakdown: Hold Everything Else Constant" intro="Change one slider at a time while holding the other two fixed to feel partial slope interpretation." badge={`ŷ = ₹${price.toFixed(2)} L`}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <SliderRow label="Area (sqft) [+0.0315/sqft]" value={sqft} min={800} max={2500} step={50} onChange={setSqft} accent={C.cyan} />
        <SliderRow label="Bedrooms [+4.99/bed]" value={beds} min={1} max={5} step={1} onChange={setBeds} accent={C.emerald} />
        <SliderRow label="Age (yrs) [−0.66/yr]" value={age} min={0} max={25} step={1} onChange={setAge} accent={C.amber} />
      </div>
      <Bar label="Intercept (baseline)" pct={(c0 / 125) * 100} color={C.muted} display={`+₹${c0.toFixed(1)}L`} />
      <Bar label="Area contribution" pct={((cSq * sqft) / 125) * 100} color={C.cyan} display={`+₹${(cSq * sqft).toFixed(1)}L`} />
      <Bar label="Bedroom contribution" pct={((cBed * beds) / 125) * 100} color={C.emerald} display={`+₹${(cBed * beds).toFixed(1)}L`} />
      <Bar label="Age depreciation" pct={(Math.abs(cAge * age) / 125) * 100} color={C.amber} display={`−₹${Math.abs(cAge * age).toFixed(1)}L`} />
    </Panel>
  );
}

/* 9. Confidence vs Prediction Interval Band */
export function ConfidenceVsPredictionBandLab() {
  const [band, setBand] = useState<'ci' | 'pi'>('pi');
  const xs = [1, 2, 3, 4, 5, 6, 7, 8];
  const mx = (x: number) => scaleLin(x, 1, 8, 48, 640);
  const my = (y: number) => scaleLin(y, 30, 108, 185, 16);
  const half = (x: number) => (band === 'ci' ? 3.2 : 10.5) * Math.sqrt(1 + ((x - 4.5) ** 2) / 14);
  const upper = xs.map((x) => `${mx(x)},${my(OLS.intercept + OLS.slope * x + half(x))}`);
  const lower = [...xs].reverse().map((x) => `${mx(x)},${my(OLS.intercept + OLS.slope * x - half(x))}`);

  return (
    <Panel tag="5.5.9 • Uncertainty Bands" tagType="purple" title="Confidence Band (Mean) vs. Prediction Band (Single Point)" intro="Predicting one individual student is much noisier than predicting the class average at x.">
      <BtnRow options={[{ v: 'ci', label: '95% Confidence Band (Mean E[Y|x])' }, { v: 'pi', label: '95% Prediction Band (Individual y)' }]} value={band} onPick={setBand} accent={band === 'ci' ? C.cyan : C.purple} />
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem' }}>
        <svg viewBox="0 0 680 200" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <motion.polygon points={[...upper, ...lower].join(' ')} fill={band === 'ci' ? C.cyan : C.purple} opacity="0.22" animate={{ opacity: 0.22 }} transition={spring} />
          <line x1={mx(1)} y1={my(OLS.intercept + OLS.slope * 1)} x2={mx(8)} y2={my(OLS.intercept + OLS.slope * 8)} stroke={C.teal} strokeWidth="2.5" />
          {HOURS.map((h, i) => <circle key={h} cx={mx(h)} cy={mapY(MARKS[i])} r={4.2} fill={C.amber} />)}
        </svg>
      </div>
    </Panel>
  );
  function mapY(y: number) {
    return my(y);
  }
}

/* 10. Error Metrics Comparator */
export function ErrorMetricsComparatorLab() {
  const [spike, setSpike] = useState(false);
  const actual = [10, 20, 30, 40, 50];
  const pred = spike ? [11, 19, 31, 39, 65] : [11, 19, 31, 39, 51];
  const mMae = mae(actual, pred);
  const mRmse = rmse(actual, pred);
  const mMse = mRmse * mRmse;

  return (
    <Panel tag="5.5.10 • Metric Sensitivity" tagType="green" title="MAE vs. MSE vs. RMSE: Watch a Single Outlier Hit Squared Error" intro="Toggle a single +15 error on the 5th prediction to see why RMSE/MSE amplify large misses.">
      <ActionBtn label={spike ? 'Remove +15 Outlier' : 'Inject +15 Outlier'} onClick={() => setSpike((s) => !s)} active={spike} accent={C.amber} />
      <div style={{ marginTop: 12 }}>
        <Bar label="MAE (Linear penalty)" pct={(mMae / 10) * 100} color={C.cyan} display={mMae.toFixed(2)} />
        <Bar label="RMSE (Squared, same units)" pct={(mRmse / 10) * 100} color={C.teal} display={mRmse.toFixed(2)} />
        <Bar label="MSE (Squared units — explodes!)" pct={(Math.min(mMse, 50) / 50) * 100} color={C.amber} display={mMse.toFixed(2)} />
      </div>
      <Note color={spike ? C.amber : C.emerald}>
        {spike
          ? `One +15 error jumped MAE to ${mMae.toFixed(2)}, while MSE skyrocketed to ${mMse.toFixed(2)} (nearly ${Math.round(mMse)}× larger than before!).`
          : 'With small balanced errors (±1), MAE and RMSE are nearly identical.'}
      </Note>
    </Panel>
  );
}
