'use client';

/**
 * Topic 5.4 Visuals — Model Training & Overfitting Checks (10 animated blocks).
 * Every block teaches one concept through live cause → effect animation using framer-motion.
 */
import React, { useEffect, useMemo, useState } from 'react';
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
  fitPolyRidge,
  polyPath,
  rmse,
  scaleLin,
  spring,
} from './ui';

// Deterministic synthetic quadratic dataset with moderate noise
const DATA_X = [0.4, 0.9, 1.3, 1.8, 2.2, 2.7, 3.1, 3.6, 4.1, 4.6, 5.0, 5.5, 6.0, 6.4, 6.9, 7.4, 7.9, 8.4, 8.9, 9.5];
const NOISE = [0.8, -1.1, 1.0, -0.5, 1.3, -0.9, 0.4, 1.2, -1.0, 0.6, -0.8, 1.1, -0.4, 0.9, -1.3, 0.5, 1.0, -0.9, 0.6, -0.7];
const trueFn = (x: number) => 3 + 2.0 * x - 0.18 * x * x;
const DATA_Y = DATA_X.map((x, i) => trueFn(x) + NOISE[i]);

const TRAIN_IDX = [0, 1, 3, 4, 6, 7, 9, 10, 12, 13, 15, 17, 19];
const TEST_IDX = [2, 5, 8, 11, 14, 16, 18];

/* 1. Train-Test Split Animator */
export function TrainTestSplitAnimator() {
  const [testPct, setTestPct] = useState(30);
  const nTotal = 20;
  const nTest = Math.max(2, Math.round((nTotal * testPct) / 100));
  const nTrain = nTotal - nTest;

  return (
    <Panel
      tag="5.4.1 • Animated Split"
      tagType="cyan"
      title="Train / Test Split Partitioner"
      intro="Slide the held-out test fraction to watch rows partition into Training (model learns here) and Test (locked vault touched once at the end)."
      badge={`${nTrain} train / ${nTest} test`}
    >
      <SliderRow label="Held-out Test Share (%)" value={testPct} min={10} max={50} step={5} onChange={setTestPct} fmt={(v) => `${v}%`} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, minmax(0, 1fr))', gap: 6, marginBottom: '0.85rem' }}>
        {Array.from({ length: nTotal }, (_, i) => {
          const isTest = i >= nTrain;
          return (
            <motion.div
              key={i}
              layout
              animate={{
                backgroundColor: isTest ? 'var(--ds-amber)' : 'var(--ds-cyan)',
                scale: isTest ? 1.03 : 1,
              }}
              transition={spring}
              style={{
                height: 28,
                borderRadius: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.68rem',
                fontFamily: C.mono,
                fontWeight: 700,
                color: '#0b1220',
              }}
            >
              {isTest ? 'TE' : 'TR'}
            </motion.div>
          );
        })}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
        <StatCard label="Training Rows" value={`${nTrain}`} sub="Fits parameters β̂" color={C.cyan} />
        <StatCard label="Test Rows (Vault)" value={`${nTest}`} sub="Unseen evaluation only" color={C.amber} />
      </div>
      <Note>
        Too small a test set makes the score noisy; too small a train set starves the model. Common defaults: <strong>80/20</strong> or <strong>70/30</strong>.
      </Note>
    </Panel>
  );
}

/* 2. Polynomial Overfitting Lab */
export function PolynomialOverfitLab() {
  const [degree, setDegree] = useState(2);
  const [showTruth, setShowTruth] = useState(true);

  const tx = TRAIN_IDX.map((i) => DATA_X[i]);
  const ty = TRAIN_IDX.map((i) => DATA_Y[i]);
  const ex = TEST_IDX.map((i) => DATA_X[i]);
  const ey = TEST_IDX.map((i) => DATA_Y[i]);

  const { trRmse, teRmse, curvePath, truthPath } = useMemo(() => {
    const model = fitPolyRidge(tx, ty, degree, 1e-5, 0, 10);
    const tr = rmse(ty, tx.map(model.predict));
    const te = rmse(ey, ex.map(model.predict));
    const mapX = (x: number) => scaleLin(x, 0, 10, 42, 650);
    const mapY = (y: number) => scaleLin(y, -1, 12, 200, 18);
    return {
      trRmse: tr,
      teRmse: te,
      curvePath: polyPath(model.predict, 0.2, 9.8, 120, mapX, mapY),
      truthPath: polyPath(trueFn, 0.2, 9.8, 80, mapX, mapY),
    };
  }, [degree, tx, ty, ex, ey]);

  const verdict =
    degree === 1
      ? { text: 'Underfit (High Bias): misses the curve', color: C.amber }
      : degree <= 3
      ? { text: 'Sweet Spot: tracks true signal smoothly', color: C.emerald }
      : { text: 'Overfit (High Variance): memorizing training noise!', color: C.purple };

  return (
    <Panel
      tag="5.4.2 • Live Fit Morph"
      tagType="teal"
      title="Polynomial Complexity: Underfit → Sweet Spot → Overfit"
      intro="Drag polynomial degree from 1 to 9. Watch the fitted curve bend toward every cyan training dot while drifting farther from unseen amber test dots."
      badge={`degree = ${degree}`}
    >
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 8 }}>
        <div style={{ flex: '1 1 240px' }}>
          <SliderRow label="Polynomial Degree (Model Complexity)" value={degree} min={1} max={9} step={1} onChange={setDegree} accent={C.teal} />
        </div>
        <ActionBtn label={showTruth ? 'Hide True Curve' : 'Show True Curve'} onClick={() => setShowTruth((s) => !s)} active={showTruth} accent={C.emerald} />
      </div>
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem', marginBottom: '0.75rem' }}>
        <svg viewBox="0 0 680 220" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {[0, 3, 6, 9].map((tick) => {
            const y = scaleLin(tick, -1, 12, 200, 18);
            return (
              <g key={tick}>
                <line x1={42} y1={y} x2={650} y2={y} stroke={C.border} strokeDasharray="3 4" />
                <text x={34} y={y + 4} textAnchor="end" fontSize="10" fill={C.muted} fontFamily={C.mono}>{tick}</text>
              </g>
            );
          })}
          {showTruth && <path d={truthPath} fill="none" stroke={C.emerald} strokeWidth="2" strokeDasharray="6 4" opacity="0.85" />}
          <motion.path d={curvePath} fill="none" stroke={C.teal} strokeWidth="2.8" animate={{ d: curvePath }} transition={{ duration: 0.35 }} />
          {tx.map((x, i) => (
            <circle key={`tr-${i}`} cx={scaleLin(x, 0, 10, 42, 650)} cy={scaleLin(ty[i], -1, 12, 200, 18)} r={5} fill={C.cyan} />
          ))}
          {ex.map((x, i) => (
            <circle key={`te-${i}`} cx={scaleLin(x, 0, 10, 42, 650)} cy={scaleLin(ey[i], -1, 12, 200, 18)} r={5.5} fill={C.amber} stroke="#0b1220" strokeWidth="1.2" />
          ))}
        </svg>
        <div style={{ display: 'flex', gap: 14, fontSize: '0.74rem', marginTop: 6, flexWrap: 'wrap', color: C.muted }}>
          <span style={{ color: C.cyan }}>● Train Points</span>
          <span style={{ color: C.amber }}>● Unseen Test Points</span>
          <span style={{ color: C.teal }}>━━ Fitted Model</span>
          {showTruth && <span style={{ color: C.emerald }}>┅┅ True Signal</span>}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
        <StatCard label="Train RMSE" value={trRmse.toFixed(3)} color={C.cyan} />
        <StatCard label="Test RMSE" value={teRmse.toFixed(3)} color={C.amber} />
        <StatCard label="Generalization Gap" value={(teRmse - trRmse).toFixed(3)} color={verdict.color} />
      </div>
      <Note color={verdict.color}><strong>Diagnosis:</strong> {verdict.text}</Note>
    </Panel>
  );
}

/* 3. Train/Test Error Curve Crossing (U-curve!) */
export function TrainTestCurveCrossingLab() {
  const [maxDeg, setMaxDeg] = useState(9);
  const [playing, setPlaying] = useState(false);

  const curve = useMemo(() => {
    const tx = TRAIN_IDX.map((i) => DATA_X[i]);
    const ty = TRAIN_IDX.map((i) => DATA_Y[i]);
    const ex = TEST_IDX.map((i) => DATA_X[i]);
    const ey = TEST_IDX.map((i) => DATA_Y[i]);
    return Array.from({ length: 9 }, (_, i) => {
      const deg = i + 1;
      const m = fitPolyRidge(tx, ty, deg, 1e-5, 0, 10);
      return {
        deg,
        tr: Math.min(4.5, rmse(ty, tx.map(m.predict))),
        te: Math.min(4.5, rmse(ey, ex.map(m.predict))),
      };
    });
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setMaxDeg((d) => {
        if (d >= 9) {
          setPlaying(false);
          return 9;
        }
        return d + 1;
      });
    }, 650);
    return () => clearInterval(id);
  }, [playing]);

  const mapX = (d: number) => scaleLin(d, 1, 9, 50, 640);
  const mapY = (e: number) => scaleLin(e, 0, 4.5, 190, 20);
  const shown = curve.slice(0, maxDeg);
  const trPath = shown.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.deg)} ${mapY(pt.tr)}`).join(' ');
  const tePath = shown.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.deg)} ${mapY(pt.te)}`).join(' ');
  const best = curve.reduce((a, b) => (b.te < a.te ? b : a));

  return (
    <Panel
      tag="5.4.3 • Animated U-Curve"
      tagType="purple"
      title="Train Error Falls Forever; Test Error Crosses Upward"
      intro="Hit Play Sweep to watch Train RMSE and Test RMSE diverge as polynomial degree increases past the optimum."
      badge={`Best test @ deg = ${best.deg}`}
    >
      <div style={{ display: 'flex', gap: 8, marginBottom: '0.85rem', flexWrap: 'wrap' }}>
        <ActionBtn
          label={playing ? 'Pause Sweep' : 'Play Sweep (deg 1 → 9)'}
          onClick={() => {
            if (!playing && maxDeg >= 9) setMaxDeg(1);
            setPlaying((p) => !p);
          }}
          active={playing}
          accent={C.purple}
        />
        <ActionBtn label="Step +1" onClick={() => setMaxDeg((d) => Math.min(9, d + 1))} disabled={maxDeg >= 9} />
        <ActionBtn label="Reset" onClick={() => { setPlaying(false); setMaxDeg(1); }} />
      </div>
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem' }}>
        <svg viewBox="0 0 680 215" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {[0, 1, 2, 3, 4].map((tick) => {
            const y = mapY(tick);
            return (
              <g key={tick}>
                <line x1={50} y1={y} x2={640} y2={y} stroke={C.border} strokeDasharray="3 4" />
                <text x={42} y={y + 4} textAnchor="end" fontSize="10" fill={C.muted} fontFamily={C.mono}>{tick}</text>
              </g>
            );
          })}
          {/* Optimal marker */}
          <line x1={mapX(best.deg)} y1={20} x2={mapX(best.deg)} y2={190} stroke={C.emerald} strokeDasharray="5 4" />
          <text x={mapX(best.deg) + 6} y={32} fontSize="10" fill={C.emerald} fontFamily={C.mono}>Sweet spot (d={best.deg})</text>
          <path d={trPath} fill="none" stroke={C.cyan} strokeWidth="2.8" />
          <path d={tePath} fill="none" stroke={C.amber} strokeWidth="2.8" />
          {shown.map((pt) => (
            <g key={pt.deg}>
              <circle cx={mapX(pt.deg)} cy={mapY(pt.tr)} r={4.5} fill={C.cyan} />
              <circle cx={mapX(pt.deg)} cy={mapY(pt.te)} r={4.5} fill={C.amber} />
              <text x={mapX(pt.deg)} y={208} textAnchor="middle" fontSize="10" fill={C.muted} fontFamily={C.mono}>d{pt.deg}</text>
            </g>
          ))}
        </svg>
        <div style={{ display: 'flex', gap: 16, fontSize: '0.75rem', marginTop: 6, flexWrap: 'wrap' }}>
          <span style={{ color: C.cyan }}>━━ Train RMSE (drops monotonically)</span>
          <span style={{ color: C.amber }}>━━ Test RMSE (U-shaped!)</span>
        </div>
      </div>
    </Panel>
  );
}

/* 4. Bias-Variance Dartboard */
export function BiasVarianceDartboardLab() {
  const [mode, setMode] = useState<'hh' | 'hl' | 'lh' | 'll'>('ll');
  const configs = {
    ll: { title: 'Low Bias • Low Variance (Ideal)', desc: 'Darts cluster tightly on the bullseye.', dx: 0, dy: 0, spread: 14, color: C.emerald },
    hl: { title: 'High Bias • Low Variance (Underfit)', desc: 'Consistently misses in the same direction — too rigid.', dx: 34, dy: -28, spread: 12, color: C.amber },
    lh: { title: 'Low Bias • High Variance (Overfit)', desc: 'Centered on average, but wildly scattered across samples.', dx: 0, dy: 0, spread: 42, color: C.purple },
    hh: { title: 'High Bias • High Variance (Broken)', desc: 'Both off-center AND inconsistent.', dx: -32, dy: 28, spread: 38, color: C.cyan },
  };
  const cfg = configs[mode];
  const rawOffsets = [
    [-0.7, 0.3], [0.5, -0.6], [0.2, 0.8], [-0.4, -0.5], [0.8, 0.1], [-0.1, 0.4], [0.3, -0.2], [-0.6, 0.7],
  ];

  return (
    <Panel
      tag="5.4.4 • Intuition"
      tagType="teal"
      title="Bias–Variance Dartboard Analogy"
      intro="Switch between the four quadrants to watch repeated training runs (darts) shift off-target (bias) or scatter wildly (variance)."
    >
      <BtnRow
        options={[
          { v: 'll', label: 'Ideal (Low/Low)' },
          { v: 'hl', label: 'Underfit (High Bias)' },
          { v: 'lh', label: 'Overfit (High Var)' },
          { v: 'hh', label: 'Worst (High/High)' },
        ]}
        value={mode}
        onPick={setMode}
        accent={cfg.color}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
        <svg viewBox="0 0 200 200" style={{ width: '100%', maxWidth: 210, height: 'auto', margin: '0 auto', display: 'block' }}>
          {[80, 56, 32, 12].map((r, i) => (
            <circle key={r} cx={100} cy={100} r={r} fill="none" stroke={i === 3 ? C.emerald : C.border} strokeWidth={i === 3 ? 2 : 1.2} />
          ))}
          <circle cx={100} cy={100} r={4} fill={C.emerald} />
          {rawOffsets.map(([ox, oy], i) => (
            <motion.circle
              key={i}
              r={5.5}
              fill={cfg.color}
              stroke="#0b1220"
              strokeWidth="1.2"
              animate={{ cx: 100 + cfg.dx + ox * cfg.spread, cy: 100 + cfg.dy + oy * cfg.spread }}
              transition={spring}
            />
          ))}
        </svg>
        <Swap k={mode}>
          <Note color={cfg.color}>
            <div style={{ fontWeight: 700, color: C.text, marginBottom: 4 }}>{cfg.title}</div>
            <div>{cfg.desc}</div>
          </Note>
        </Swap>
      </div>
    </Panel>
  );
}

/* 5. Bias-Variance Decomposition Stacked Bars */
export function BiasVarianceDecompLab() {
  const [complexity, setComplexity] = useState(4);
  const bias2 = Math.max(0.08, 3.6 * Math.exp(-0.55 * complexity));
  const variance = 0.06 * Math.exp(0.45 * complexity);
  const noise = 0.6;
  const total = bias2 + variance + noise;
  const maxTotal = 6;

  return (
    <Panel
      tag="5.4.5 • Decomposition"
      tagType="blue"
      title="Expected Test Error = Bias² + Variance + Irreducible Noise"
      intro="Slide model complexity to watch Bias² shrink while Variance explodes — leaving the irreducible noise floor σ² untouched."
      badge={`Total MSE ≈ ${total.toFixed(2)}`}
    >
      <SliderRow label="Model Complexity" value={complexity} min={1} max={9} step={1} onChange={setComplexity} accent={C.cyan} />
      <Bar label="Bias² (underfitting penalty)" pct={(bias2 / maxTotal) * 100} color={C.amber} display={bias2.toFixed(2)} />
      <Bar label="Variance (overfitting sensitivity)" pct={(variance / maxTotal) * 100} color={C.purple} display={variance.toFixed(2)} />
      <Bar label="Irreducible Noise (σ² floor)" pct={(noise / maxTotal) * 100} color={C.muted} display={noise.toFixed(2)} />
      <Bar label="Expected Total Test MSE" pct={(total / maxTotal) * 100} color={C.cyan} display={total.toFixed(2)} />
    </Panel>
  );
}

/* 6. K-Fold Cross-Validation Rotator */
export function KFoldRotationLab() {
  const [k, setK] = useState(5);
  const [activeFold, setActiveFold] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActiveFold((f) => (f + 1) % k);
    }, 850);
    return () => clearInterval(id);
  }, [playing, k]);

  const foldScores = useMemo(() => {
    // Realistic per-fold RMSE derived deterministically
    return Array.from({ length: k }, (_, f) => {
      const idx = DATA_X.map((_, i) => i);
      const valIdx = idx.filter((i) => i % k === f);
      const trIdx = idx.filter((i) => i % k !== f);
      const m = fitPolyRidge(
        trIdx.map((i) => DATA_X[i]),
        trIdx.map((i) => DATA_Y[i]),
        2,
        1e-5,
        0,
        10
      );
      return rmse(valIdx.map((i) => DATA_Y[i]), valIdx.map((i) => m.predict(DATA_X[i])));
    });
  }, [k]);

  const avg = foldScores.reduce((s, v) => s + v, 0) / foldScores.length;

  return (
    <Panel
      tag="5.4.6 • Animated CV"
      tagType="green"
      title="K-Fold Cross-Validation Fold Rotator"
      intro="Every observation gets a turn in the amber Validation fold exactly once. Averaging K folds beats relying on one lucky/unlucky split."
      badge={`Fold ${activeFold + 1}/${k} • Mean RMSE = ${avg.toFixed(3)}`}
    >
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
        <BtnRow options={[{ v: 3, label: '3-Fold' }, { v: 4, label: '4-Fold' }, { v: 5, label: '5-Fold' }]} value={k} onPick={(v) => { setK(v); setActiveFold(0); }} accent={C.emerald} />
        <ActionBtn label={playing ? 'Pause' : 'Play Rotation'} onClick={() => setPlaying((p) => !p)} active={playing} accent={C.emerald} />
        <ActionBtn label="Next Fold" onClick={() => setActiveFold((f) => (f + 1) % k)} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${k}, minmax(0, 1fr))`, gap: 8, marginBottom: '0.85rem' }}>
        {foldScores.map((sc, f) => {
          const isVal = f === activeFold;
          return (
            <motion.button
              key={f}
              onClick={() => setActiveFold(f)}
              animate={{
                backgroundColor: isVal ? 'var(--ds-amber)' : 'var(--ds-bg-core)',
                scale: isVal ? 1.03 : 1,
              }}
              transition={spring}
              style={{
                padding: '0.65rem 0.5rem',
                borderRadius: 6,
                border: `1px solid ${isVal ? C.amber : C.border}`,
                cursor: 'pointer',
                color: isVal ? '#0b1220' : C.text,
                fontFamily: C.mono,
              }}
            >
              <div style={{ fontSize: '0.7rem', fontWeight: 700 }}>{isVal ? 'VALID' : 'TRAIN'} F{f + 1}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: 2 }}>{sc.toFixed(2)}</div>
            </motion.button>
          );
        })}
      </div>
      <StatCard label={`${k}-Fold Mean CV RMSE`} value={avg.toFixed(3)} sub={`Active fold ${activeFold + 1}: ${foldScores[activeFold].toFixed(3)}`} color={C.emerald} />
    </Panel>
  );
}

/* 7. Data Leakage Trap */
export function DataLeakageTrapLab() {
  const [leaky, setLeaky] = useState(true);
  return (
    <Panel
      tag="5.4.7 • Leakage Alert"
      tagType="warm-gray"
      title="Data Leakage Trap: Where Should StandardScaler Live?"
      intro="Compare fitting a scaler on the entire dataset before splitting versus fitting it cleanly inside the training Pipeline."
    >
      <BtnRow
        options={[
          { v: 'leak', label: 'Scale BEFORE Split (Leak!)' },
          { v: 'clean', label: 'Scale INSIDE Pipeline (Clean)' },
        ]}
        value={leaky ? 'leak' : 'clean'}
        onPick={(v) => setLeaky(v === 'leak')}
        accent={leaky ? C.amber : C.emerald}
      />
      <Swap k={leaky ? 'leak' : 'clean'}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', background: C.layer, padding: '0.9rem', borderRadius: 8, border: `1px solid ${leaky ? C.amber : C.emerald}` }}>
          {(leaky
            ? ['Raw Data (Train + Test)', 'scaler.fit_transform(ALL) ⚠', 'train_test_split()', 'Inflated Test Score']
            : ['Raw Data', 'train_test_split()', 'Pipeline.fit(TRAIN only) ✓', 'Honest Test Score']
          ).map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{ padding: '6px 10px', borderRadius: 6, background: C.surface, border: `1px solid ${leaky && i === 1 ? C.amber : !leaky && i === 2 ? C.emerald : C.border}`, fontSize: '0.78rem', fontFamily: C.mono, color: C.text }}>
                {step}
              </div>
              {i < arr.length - 1 && <span style={{ color: C.muted }}>→</span>}
            </React.Fragment>
          ))}
        </div>
        <Note color={leaky ? C.amber : C.emerald}>
          {leaky
            ? 'Test mean and variance leaked into training before evaluation! Always fit preprocessing strictly on training folds.'
            : 'Wrapping preprocessing inside sklearn Pipeline guarantees every CV fold computes fresh stats on its training split only.'}
        </Note>
      </Swap>
    </Panel>
  );
}

/* 8. Learning Curve Simulator */
export function LearningCurveSimulator() {
  const [regime, setRegime] = useState<'bias' | 'variance'>('variance');
  const sizes = [10, 25, 50, 100, 180, 280];
  const tr = regime === 'bias' ? [1.7, 1.9, 2.0, 2.05, 2.1, 2.12] : [0.2, 0.45, 0.7, 0.85, 0.95, 1.0];
  const va = regime === 'bias' ? [2.8, 2.45, 2.32, 2.26, 2.22, 2.2] : [3.8, 2.7, 2.0, 1.55, 1.32, 1.2];
  const mx = (n: number) => scaleLin(n, 10, 280, 48, 640);
  const my = (e: number) => scaleLin(e, 0, 4.2, 185, 20);

  return (
    <Panel
      tag="5.4.8 • Learning Curves"
      tagType="cyan"
      title="Will More Data Actually Help? Learning Curve Diagnostic"
      intro="Toggle High Bias vs High Variance to see whether collecting more rows closes the error gap."
    >
      <BtnRow
        options={[
          { v: 'variance', label: 'High Variance (Overfit)' },
          { v: 'bias', label: 'High Bias (Underfit)' },
        ]}
        value={regime}
        onPick={setRegime}
        accent={regime === 'variance' ? C.emerald : C.amber}
      />
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem' }}>
        <svg viewBox="0 0 680 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <motion.path d={sizes.map((n, i) => `${i === 0 ? 'M' : 'L'} ${mx(n)} ${my(tr[i])}`).join(' ')} fill="none" stroke={C.cyan} strokeWidth="2.8" animate={{ d: sizes.map((n, i) => `${i === 0 ? 'M' : 'L'} ${mx(n)} ${my(tr[i])}`).join(' ') }} transition={{ duration: 0.35 }} />
          <motion.path d={sizes.map((n, i) => `${i === 0 ? 'M' : 'L'} ${mx(n)} ${my(va[i])}`).join(' ')} fill="none" stroke={C.amber} strokeWidth="2.8" animate={{ d: sizes.map((n, i) => `${i === 0 ? 'M' : 'L'} ${mx(n)} ${my(va[i])}`).join(' ') }} transition={{ duration: 0.35 }} />
          {sizes.map((n) => (
            <text key={n} x={mx(n)} y={200} textAnchor="middle" fontSize="9.5" fill={C.muted} fontFamily={C.mono}>n={n}</text>
          ))}
        </svg>
      </div>
      <Note color={regime === 'variance' ? C.emerald : C.amber}>
        {regime === 'variance'
          ? 'Wide gap shrinks as n grows → collecting MORE DATA or adding regularization helps!'
          : 'Both curves plateau together at high error → more data will NOT help; add richer features or a more flexible model.'}
      </Note>
    </Panel>
  );
}

/* 9. Ridge Regularization Shrinkage Lab */
export function RegularizationShrinkageLab() {
  const [alphaExp, setAlphaExp] = useState(-1); // 10^alphaExp
  const alpha = 10 ** alphaExp;
  const tx = TRAIN_IDX.map((i) => DATA_X[i]);
  const ty = TRAIN_IDX.map((i) => DATA_Y[i]);
  const ex = TEST_IDX.map((i) => DATA_X[i]);
  const ey = TEST_IDX.map((i) => DATA_Y[i]);

  const { path, te, tr, wNorm } = useMemo(() => {
    const m = fitPolyRidge(tx, ty, 9, alpha, 0, 10);
    const mapX = (x: number) => scaleLin(x, 0, 10, 42, 650);
    const mapY = (y: number) => scaleLin(y, -1, 12, 185, 16);
    return {
      path: polyPath(m.predict, 0.2, 9.8, 120, mapX, mapY),
      tr: rmse(ty, tx.map(m.predict)),
      te: rmse(ey, ex.map(m.predict)),
      wNorm: Math.sqrt(m.coefs.slice(1).reduce((s, w) => s + w * w, 0)),
    };
  }, [alpha, tx, ty, ex, ey]);

  return (
    <Panel
      tag="5.4.9 • Regularization"
      tagType="teal"
      title="Ridge (L2) Penalty Taming a Degree-9 Curve"
      intro="Increase penalty λ (α) to shrink extreme polynomial weights ‖w‖₂ and smooth out overfitting wiggles."
      badge={`λ = ${alpha < 0.01 ? alpha.toFixed(4) : alpha.toFixed(2)}`}
    >
      <SliderRow label="Log₁₀ Penalty Strength (λ = 10^x)" value={alphaExp} min={-4} max={2} step={0.5} onChange={setAlphaExp} fmt={(v) => `10^${v} (${(10 ** v).toFixed(3)})`} accent={C.teal} />
      <div style={{ background: C.layer, borderRadius: 8, border: `1px solid ${C.border}`, padding: '0.6rem', marginBottom: 8 }}>
        <svg viewBox="0 0 680 200" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <motion.path d={path} fill="none" stroke={C.teal} strokeWidth="2.8" animate={{ d: path }} transition={{ duration: 0.3 }} />
          {tx.map((x, i) => <circle key={`tr-${i}`} cx={scaleLin(x, 0, 10, 42, 650)} cy={scaleLin(ty[i], -1, 12, 185, 16)} r={4.5} fill={C.cyan} />)}
          {ex.map((x, i) => <circle key={`te-${i}`} cx={scaleLin(x, 0, 10, 42, 650)} cy={scaleLin(ey[i], -1, 12, 185, 16)} r={5} fill={C.amber} />)}
        </svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
        <StatCard label="Train RMSE" value={tr.toFixed(3)} color={C.cyan} />
        <StatCard label="Test RMSE" value={te.toFixed(3)} color={C.amber} />
        <StatCard label="Weight Norm ‖w‖₂" value={wNorm.toFixed(2)} color={C.purple} />
      </div>
    </Panel>
  );
}

/* 10. Overfitting Detective Checklist */
export function OverfitDetectiveChecklist() {
  const cases = [
    { id: 'c1', label: 'Train R²=0.99, Test R²=0.52', verdict: 'Severe Overfitting (High Variance)', fix: 'Simplify features, add Ridge/Lasso penalty, or collect more training rows.', color: C.purple },
    { id: 'c2', label: 'Train R²=0.41, Test R²=0.39', verdict: 'Underfitting (High Bias)', fix: 'Add polynomial/interaction terms or richer domain features.', color: C.amber },
    { id: 'c3', label: 'Train R²=0.91, Test R²=0.89', verdict: 'Well-Generalized Sweet Spot', fix: 'Verify residuals & run final check on untouched hold-out set.', color: C.emerald },
    { id: 'c4', label: 'Test R² > Train R² by +0.18', verdict: 'Suspicious Leakage / Tiny Test Split', fix: 'Audit preprocessing order (fit inside Pipeline) and switch to K-fold CV.', color: C.cyan },
  ];
  const [idx, setIdx] = useState(0);
  const c = cases[idx];
  return (
    <Panel tag="5.4.10 • Exam Check" tagType="green" title="Overfitting Diagnostic Quick-Cards" intro="Pick a train/test score signature to reveal the exact diagnosis and engineering remedy.">
      <BtnRow options={cases.map((x, i) => ({ v: i, label: x.label }))} value={idx} onPick={setIdx} accent={c.color} />
      <Swap k={c.id}>
        <Note color={c.color}>
          <div style={{ fontWeight: 700, color: C.text, marginBottom: 4 }}>{c.verdict}</div>
          <div><strong>Fix:</strong> {c.fix}</div>
        </Note>
      </Swap>
    </Panel>
  );
}
