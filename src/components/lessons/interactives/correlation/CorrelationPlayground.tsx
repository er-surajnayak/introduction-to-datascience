'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Button, Tag, NumberInput, Checkbox, InlineNotification } from '@carbon/react';
import { Reset, Add, TrashCan, Analytics, ChartLine, DragHorizontal } from '@carbon/icons-react';
import {
  pearsonCorrelation,
  mean,
  linearRegressionLine,
  correlationStrengthLabel,
} from '@/lib/correlationStats';

interface Point {
  id: string;
  x: number;
  y: number;
}

const PRESET_POSITIVE: Point[] = [
  { id: 'p1', x: 10, y: 15 },
  { id: 'p2', x: 20, y: 28 },
  { id: 'p3', x: 30, y: 35 },
  { id: 'p4', x: 40, y: 50 },
  { id: 'p5', x: 50, y: 62 },
  { id: 'p6', x: 60, y: 75 },
  { id: 'p7', x: 70, y: 82 },
  { id: 'p8', x: 80, y: 92 },
];

const PRESET_NEGATIVE: Point[] = [
  { id: 'p1', x: 10, y: 90 },
  { id: 'p2', x: 20, y: 82 },
  { id: 'p3', x: 30, y: 70 },
  { id: 'p4', x: 40, y: 58 },
  { id: 'p5', x: 50, y: 44 },
  { id: 'p6', x: 60, y: 38 },
  { id: 'p7', x: 70, y: 22 },
  { id: 'p8', x: 80, y: 14 },
];

const PRESET_ZERO: Point[] = [
  { id: 'p1', x: 15, y: 80 },
  { id: 'p2', x: 25, y: 30 },
  { id: 'p3', x: 35, y: 70 },
  { id: 'p4', x: 45, y: 20 },
  { id: 'p5', x: 55, y: 90 },
  { id: 'p6', x: 65, y: 40 },
  { id: 'p7', x: 75, y: 85 },
  { id: 'p8', x: 85, y: 25 },
];

export function CorrelationPlayground() {
  const [points, setPoints] = useState<Point[]>(PRESET_POSITIVE);
  const [initialPoints, setInitialPoints] = useState<Point[]>(PRESET_POSITIVE);
  const [presetName, setPresetName] = useState<'positive' | 'negative' | 'zero'>('positive');
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);
  const [showRegressionLine, setShowRegressionLine] = useState<boolean>(true);
  const [showMeanLines, setShowMeanLines] = useState<boolean>(true);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  // SVG coordinate configuration
  const svgWidth = 560;
  const svgHeight = 340;
  const padding = 50;
  const minX = 0;
  const maxX = 100;
  const minY = 0;
  const maxY = 100;

  const toSvgX = (x: number) => padding + ((x - minX) / (maxX - minX)) * (svgWidth - 2 * padding);
  const toSvgY = (y: number) => svgHeight - padding - ((y - minY) / (maxY - minY)) * (svgHeight - 2 * padding);

  const fromSvgX = (svgX: number) => {
    const raw = minX + ((svgX - padding) / (svgWidth - 2 * padding)) * (maxX - minX);
    return Math.max(minX, Math.min(maxX, Math.round(raw)));
  };

  const fromSvgY = (svgY: number) => {
    const raw = minY + ((svgHeight - padding - svgY) / (svgHeight - 2 * padding)) * (maxY - minY);
    return Math.max(minY, Math.min(maxY, Math.round(raw)));
  };

  const currentXs = points.map((p) => p.x);
  const currentYs = points.map((p) => p.y);

  const initialXs = initialPoints.map((p) => p.x);
  const initialYs = initialPoints.map((p) => p.y);

  const rCurrent = pearsonCorrelation(currentXs, currentYs);
  const rInitial = pearsonCorrelation(initialXs, initialYs);

  const meanXVal = mean(currentXs);
  const meanYVal = mean(currentYs);

  const regression = linearRegressionLine(currentXs, currentYs);
  const strengthInfo = correlationStrengthLabel(rCurrent);

  // Load preset
  const loadPreset = (name: 'positive' | 'negative' | 'zero') => {
    let dataset: Point[];
    if (name === 'positive') dataset = PRESET_POSITIVE;
    else if (name === 'negative') dataset = PRESET_NEGATIVE;
    else dataset = PRESET_ZERO;

    setPoints([...dataset]);
    setInitialPoints([...dataset]);
    setPresetName(name);
    setSelectedPointId(null);
  };

  // Dragging handlers
  const handlePointerDown = (id: string, e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    setDraggingId(id);
    setSelectedPointId(id);
  };

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!draggingId || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      // Scale to internal SVG viewBox dimensions
      const scaleX = svgWidth / rect.width;
      const scaleY = svgHeight / rect.height;

      const newX = fromSvgX(clientX * scaleX);
      const newY = fromSvgY(clientY * scaleY);

      setPoints((prev) => prev.map((p) => (p.id === draggingId ? { ...p, x: newX, y: newY } : p)));
    },
    [draggingId]
  );

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingId) {
      try {
        (e.target as Element).releasePointerCapture(e.pointerId);
      } catch {
        // Safe fallback
      }
      setDraggingId(null);
    }
  };

  // Add random observation
  const handleAddPoint = () => {
    const newId = `p-${Date.now().toString().slice(-4)}`;
    const newX = Math.round(20 + Math.random() * 60);
    const newY = Math.round(20 + Math.random() * 60);
    const newPoints = [...points, { id: newId, x: newX, y: newY }];
    setPoints(newPoints);
    setSelectedPointId(newId);
  };

  // Remove selected observation
  const handleRemovePoint = () => {
    if (!selectedPointId || points.length <= 2) return;
    setPoints((prev) => prev.filter((p) => p.id !== selectedPointId));
    setSelectedPointId(null);
  };

  // Reset to initial preset
  const handleReset = () => {
    setPoints([...initialPoints]);
    setSelectedPointId(null);
  };

  const selectedPoint = points.find((p) => p.id === selectedPointId);

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2.5rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-strong)',
        marginBottom: '2.5rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="purple" size="md">Section 3.4.10</Tag>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--ds-text-primary)' }}>
            HERO LAB: Interactive Correlation Playground
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Tag type="blue" size="md">
            Observations n = {points.length}
          </Tag>
        </div>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
        Click and drag any scatter point directly on the canvas below. Watch how Pearson&apos;s r, the regression slope, and mean center lines update instantaneously in real time.
      </p>

      {/* Control Presets & Toggles */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          background: 'var(--ds-bg-core)',
          padding: '1rem',
          borderRadius: '4px',
          border: '1px solid var(--ds-border-subtle)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--ds-text-muted)', marginRight: '4px' }}>
            Presets:
          </span>
          <Button
            size="sm"
            kind={presetName === 'positive' ? 'primary' : 'tertiary'}
            onClick={() => loadPreset('positive')}
          >
            Positive Preset
          </Button>
          <Button
            size="sm"
            kind={presetName === 'negative' ? 'primary' : 'tertiary'}
            onClick={() => loadPreset('negative')}
          >
            Negative Preset
          </Button>
          <Button
            size="sm"
            kind={presetName === 'zero' ? 'primary' : 'tertiary'}
            onClick={() => loadPreset('zero')}
          >
            Near-Zero Preset
          </Button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <Checkbox
            id="toggle-regression-line"
            labelText="Least-Squares Line"
            checked={showRegressionLine}
            onChange={(_, { checked }) => setShowRegressionLine(checked)}
          />
          <Checkbox
            id="toggle-mean-lines"
            labelText="Mean Markers (X̄, Ȳ)"
            checked={showMeanLines}
            onChange={(_, { checked }) => setShowMeanLines(checked)}
          />
        </div>
      </div>

      {/* Main Grid: Interactive Canvas + Live Readout Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* SVG Interactive Canvas */}
        <div
          style={{
            background: 'var(--ds-bg-core)',
            padding: '1rem',
            borderRadius: '4px',
            border: '1px solid var(--ds-border-subtle)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <svg
            ref={svgRef}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            style={{
              width: '100%',
              maxWidth: '560px',
              height: 'auto',
              cursor: draggingId ? 'grabbing' : 'default',
              touchAction: 'none',
              overflow: 'visible',
            }}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            <desc id="playground-desc">
              Interactive scatter plot with {points.length} points. Current Pearson correlation coefficient is{' '}
              {rCurrent !== undefined ? rCurrent.toFixed(3) : 'undefined'}.
            </desc>

            {/* Grid Lines */}
            {[20, 40, 60, 80, 100].map((t) => (
              <g key={`y-grid-${t}`}>
                <line x1={padding} y1={toSvgY(t)} x2={svgWidth - padding} y2={toSvgY(t)} stroke="var(--ds-border-subtle)" strokeDasharray="3 3" />
                <text x={padding - 8} y={toSvgY(t) + 4} textAnchor="end" fill="var(--ds-text-muted)" fontSize="10" fontFamily="var(--ds-font-mono)">
                  {t}
                </text>
              </g>
            ))}

            {[20, 40, 60, 80, 100].map((t) => (
              <g key={`x-grid-${t}`}>
                <line x1={toSvgX(t)} y1={padding} x2={toSvgX(t)} y2={svgHeight - padding} stroke="var(--ds-border-subtle)" strokeDasharray="3 3" />
                <text x={toSvgX(t)} y={svgHeight - padding + 16} textAnchor="middle" fill="var(--ds-text-muted)" fontSize="10" fontFamily="var(--ds-font-mono)">
                  {t}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={padding} y1={svgHeight - padding} x2={svgWidth - padding} y2={svgHeight - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />
            <line x1={padding} y1={padding} x2={padding} y2={svgHeight - padding} stroke="var(--ds-border-strong)" strokeWidth="1.5" />

            <text x={svgWidth / 2} y={svgHeight - 8} textAnchor="middle" fill="var(--ds-text-secondary)" fontSize="11" fontWeight="600">
              Variable X
            </text>
            <text x={-svgHeight / 2} y={14} transform="rotate(-90)" textAnchor="middle" fill="var(--ds-text-secondary)" fontSize="11" fontWeight="600">
              Variable Y
            </text>

            {/* Mean Reference Crosshairs */}
            {showMeanLines && points.length > 0 && (
              <g>
                <line
                  x1={toSvgX(meanXVal)}
                  y1={padding}
                  x2={toSvgX(meanXVal)}
                  y2={svgHeight - padding}
                  stroke="var(--ds-purple)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1={padding}
                  y1={toSvgY(meanYVal)}
                  x2={svgWidth - padding}
                  y2={toSvgY(meanYVal)}
                  stroke="var(--ds-purple)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text x={toSvgX(meanXVal) + 4} y={padding + 12} fill="var(--ds-purple)" fontSize="10" fontWeight="600">
                  X̄={meanXVal.toFixed(1)}
                </text>
                <text x={svgWidth - padding - 45} y={toSvgY(meanYVal) - 6} fill="var(--ds-purple)" fontSize="10" fontWeight="600">
                  Ȳ={meanYVal.toFixed(1)}
                </text>
              </g>
            )}

            {/* Regression Line */}
            {showRegressionLine && regression && (
              <line
                x1={toSvgX(minX)}
                y1={toSvgY(regression.slope * minX + regression.intercept)}
                x2={toSvgX(maxX)}
                y2={toSvgY(regression.slope * maxX + regression.intercept)}
                stroke="var(--ds-blue)"
                strokeWidth="2.5"
              />
            )}

            {/* Interactive Draggable Points */}
            {points.map((p, idx) => {
              const isSelected = p.id === selectedPointId;
              const isDragging = p.id === draggingId;
              return (
                <g key={p.id}>
                  {/* Larger hit-target area */}
                  <circle
                    cx={toSvgX(p.x)}
                    cy={toSvgY(p.y)}
                    r="16"
                    fill="transparent"
                    style={{ cursor: 'grab' }}
                    onPointerDown={(e) => handlePointerDown(p.id, e)}
                  />
                  {/* Visible circle */}
                  <circle
                    cx={toSvgX(p.x)}
                    cy={toSvgY(p.y)}
                    r={isSelected ? 8 : 6}
                    fill={isSelected ? 'var(--ds-teal)' : isDragging ? 'var(--ds-magenta)' : 'var(--ds-blue)'}
                    stroke="var(--ds-bg-core)"
                    strokeWidth="2"
                    style={{ pointerEvents: 'none' }}
                  />
                  <text
                    x={toSvgX(p.x) + 9}
                    y={toSvgY(p.y) - 6}
                    fill="var(--ds-text-primary)"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="var(--ds-font-mono)"
                    style={{ pointerEvents: 'none', userSelect: 'none' }}
                  >
                    #{idx + 1}({p.x},{p.y})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Live Metrics & Comparison Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: 'var(--ds-bg-core)', padding: '1.25rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Live Calculated Pearson Coefficient
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span
                style={{
                  fontSize: '2.25rem',
                  fontWeight: 700,
                  fontFamily: 'var(--ds-font-mono)',
                  color:
                    rCurrent === undefined
                      ? 'var(--ds-text-muted)'
                      : rCurrent > 0
                      ? 'var(--ds-teal)'
                      : rCurrent < 0
                      ? 'var(--ds-magenta)'
                      : 'var(--ds-text-primary)',
                }}
              >
                {rCurrent !== undefined ? (rCurrent > 0 ? `+${rCurrent.toFixed(4)}` : rCurrent.toFixed(4)) : 'Undefined'}
              </span>
              <Tag type={strengthInfo.strength === 'perfect' || strengthInfo.strength === 'strong' ? 'green' : 'blue'}>
                {strengthInfo.label}
              </Tag>
            </div>

            {/* Before vs After comparison */}
            <div style={{ marginTop: '0.75rem', fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', borderTop: '1px solid var(--ds-border-subtle)', paddingTop: '0.5rem' }}>
              <span>Initial Preset r: </span>
              <code style={{ fontFamily: 'var(--ds-font-mono)', fontWeight: 600 }}>
                {rInitial !== undefined ? (rInitial > 0 ? `+${rInitial.toFixed(4)}` : rInitial.toFixed(4)) : 'Undefined'}
              </code>
              {rCurrent !== undefined && rInitial !== undefined && (
                <span style={{ marginLeft: '12px', color: 'var(--ds-cyan)' }}>
                  (&Delta;r = {(rCurrent - rInitial > 0 ? `+` : '') + (rCurrent - rInitial).toFixed(4)})
                </span>
              )}
            </div>
          </div>

          {/* Regression Formula Specs */}
          <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Best-Fit Least-Squares Line Specs
            </div>
            {regression ? (
              <div style={{ fontSize: '0.875rem', fontFamily: 'var(--ds-font-mono)' }}>
                <div>
                  Equation: <strong>y = {regression.slope.toFixed(2)}x {regression.intercept >= 0 ? `+ ${regression.intercept.toFixed(2)}` : `- ${Math.abs(regression.intercept).toFixed(2)}`}</strong>
                </div>
                <div style={{ color: 'var(--ds-text-secondary)', marginTop: '4px', fontSize: '0.8125rem' }}>
                  R&sup2; (Variance Explained) = {(regression.r2 * 100).toFixed(1)}%
                </div>
              </div>
            ) : (
              <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)' }}>
                Regression line is vertical or undefined (all X points share identical values).
              </div>
            )}
          </div>

          {/* Accessible Observation Editor */}
          <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--ds-border-subtle)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--ds-text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Keyboard Accessible Point Editor
            </div>
            {selectedPoint ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                <NumberInput
                  id="point-editor-x"
                  label={`Point #${points.findIndex((p) => p.id === selectedPoint.id) + 1} X`}
                  min={0}
                  max={100}
                  step={1}
                  value={selectedPoint.x}
                  onChange={(_, { value }) => {
                    const num = typeof value === 'number' ? value : parseInt(value, 10);
                    if (!Number.isNaN(num)) {
                      setPoints((prev) => prev.map((p) => (p.id === selectedPoint.id ? { ...p, x: num } : p)));
                    }
                  }}
                />
                <NumberInput
                  id="point-editor-y"
                  label={`Point #${points.findIndex((p) => p.id === selectedPoint.id) + 1} Y`}
                  min={0}
                  max={100}
                  step={1}
                  value={selectedPoint.y}
                  onChange={(_, { value }) => {
                    const num = typeof value === 'number' ? value : parseInt(value, 10);
                    if (!Number.isNaN(num)) {
                      setPoints((prev) => prev.map((p) => (p.id === selectedPoint.id ? { ...p, y: num } : p)));
                    }
                  }}
                />
              </div>
            ) : (
              <div style={{ fontSize: '0.8125rem', color: 'var(--ds-text-muted)', marginBottom: '8px' }}>
                Click any circle on the plot to edit coordinates with precision inputs.
              </div>
            )}

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Button size="sm" kind="tertiary" renderIcon={Add} onClick={handleAddPoint}>
                Add Point
              </Button>
              <Button
                size="sm"
                kind="danger--ghost"
                renderIcon={TrashCan}
                disabled={!selectedPointId || points.length <= 2}
                onClick={handleRemovePoint}
              >
                Delete Selected
              </Button>
              <Button size="sm" kind="ghost" renderIcon={Reset} onClick={handleReset}>
                Reset Dataset
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Undefined Variance Alert if applicable */}
      {rCurrent === undefined && (
        <InlineNotification
          kind="warning"
          title="Correlation is Undefined (NaN)"
          subtitle="All X coordinates (or all Y coordinates) are identical, meaning zero variance. The denominator in Pearson's formula evaluates to sqrt(0) = 0. The app correctly displays 'Undefined' rather than falsifying a zero coefficient."
        />
      )}
    </div>
  );
}
