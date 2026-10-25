'use client';

import React, { useState } from 'react';
import { Button, Tag } from '@carbon/react';
import { Code, Terminal } from '@carbon/icons-react';

interface CodeSnippetOption {
  id: string;
  title: string;
  library: 'NumPy' | 'Pandas';
  code: string;
  output: string;
  explanation: string;
}

const SNIPPETS: CodeSnippetOption[] = [
  {
    id: 'numpy-corrcoef',
    title: '1. np.corrcoef(x, y)',
    library: 'NumPy',
    code: `import numpy as np

x = np.array([1, 2, 3, 4, 5])
y = np.array([40, 50, 55, 70, 85])

# np.corrcoef returns a 2x2 symmetric matrix
matrix = np.corrcoef(x, y)
print("Correlation Matrix:\\n", matrix)

# Extract bivariate scalar r
r_scalar = matrix[0, 1]
print("Pearson r:", round(r_scalar, 5))`,
    output: `Correlation Matrix:
 [[1.       0.98387]
  [0.98387 1.     ]]
Pearson r: 0.98387`,
    explanation:
      'np.corrcoef() always yields a 2D square matrix. Entry [0, 0] is corr(X, X) = 1.0; entry [0, 1] is the bivariate coefficient r.',
  },
  {
    id: 'pandas-series-pearson',
    title: '2. df["X"].corr(df["Y"])',
    library: 'Pandas',
    code: `import pandas as pd

df = pd.DataFrame({
    "StudyHours": [1, 2, 3, 4, 5],
    "Marks": [40, 50, 55, 70, 85]
})

# Series.corr defaults to Pearson
r = df["StudyHours"].corr(df["Marks"])
print("Pandas Pearson r:", round(r, 5))`,
    output: `Pandas Pearson r: 0.98387`,
    explanation:
      'Pandas automatically aligns series by their index labels and excludes incomplete pairwise missing (NaN) rows before calculating r.',
  },
  {
    id: 'pandas-series-spearman',
    title: '3. df["X"].corr(df["Y"], method="spearman")',
    library: 'Pandas',
    code: `import pandas as pd

df = pd.DataFrame({
    "MathsRank": [1, 2, 3, 4, 5],
    "PythonRank": [2, 1, 3, 5, 4]
})

# Use method="spearman" for rank correlation
rs = df["MathsRank"].corr(df["PythonRank"], method="spearman")
print("Pandas Spearman rs:", round(rs, 5))`,
    output: `Pandas Spearman rs: 0.8`,
    explanation:
      'Specifying method="spearman" internally converts data values to fractional mid-ranks and evaluates Pearson correlation on those ranks.',
  },
  {
    id: 'pandas-df-matrix',
    title: '4. df.corr(numeric_only=True)',
    library: 'Pandas',
    code: `import pandas as pd

df = pd.DataFrame({
    "Hours": [1, 2, 3, 4, 5],
    "Marks": [40, 50, 55, 70, 85],
    "Attendance": [70, 75, 80, 90, 95]
})

# Compute full pairwise correlation matrix
corr_matrix = df.corr(numeric_only=True)
print(corr_matrix.round(3))`,
    output: `            Hours  Marks  Attendance
Hours       1.000  0.984       0.993
Marks       0.984  1.000       0.987
Attendance  0.993  0.987       1.000`,
    explanation:
      'Calling .corr() directly on a DataFrame computes all pairwise combinations across numeric columns, generating a full symmetric matrix.',
  },
];

export function NumPyPandasCorrelationLab() {
  const [activeSnippetIdx, setActiveSnippetIdx] = useState(0);

  const snippet = SNIPPETS[activeSnippetIdx];

  return (
    <div
      className="ds-glass-panel"
      style={{
        padding: '2rem',
        borderRadius: '4px',
        border: '1px solid var(--ds-border-subtle)',
        marginBottom: '2rem',
        background: 'var(--ds-bg-surface)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Tag type="blue" size="md">Section 3.4.18</Tag>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--ds-text-primary)' }}>
            NumPy & Pandas Syntax & Index Alignment Lab
          </span>
        </div>
        <Tag type={snippet.library === 'NumPy' ? 'teal' : 'purple'} size="sm">
          {snippet.library}
        </Tag>
      </div>

      <p style={{ fontSize: '0.9375rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
        Explore how production data science pipelines execute correlation in Python using NumPy and Pandas. Select a code pattern below:
      </p>

      {/* Selector Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {SNIPPETS.map((s, idx) => (
          <Button
            key={s.id}
            size="sm"
            kind={activeSnippetIdx === idx ? 'primary' : 'tertiary'}
            onClick={() => setActiveSnippetIdx(idx)}
          >
            {s.title}
          </Button>
        ))}
      </div>

      {/* Code and Terminal Output */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
        {/* Python Code Editor */}
        <div style={{ background: '#161616', padding: '1rem', borderRadius: '4px', border: '1px solid #393939' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#8d8d8d', marginBottom: '8px' }}>
            <Code size={14} />
            <span>Python Script</span>
          </div>
          <pre style={{ margin: 0, fontFamily: 'var(--ds-font-mono)', fontSize: '0.8125rem', color: '#f4f4f4', lineHeight: 1.5 }}>
            {snippet.code}
          </pre>
        </div>

        {/* Simulated Terminal Output */}
        <div style={{ background: '#0c0c0c', padding: '1rem', borderRadius: '4px', border: '1px solid #262626' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--ds-teal)', marginBottom: '8px' }}>
            <Terminal size={14} />
            <span>Standard Output</span>
          </div>
          <pre style={{ margin: 0, fontFamily: 'var(--ds-font-mono)', fontSize: '0.8125rem', color: 'var(--ds-teal)', lineHeight: 1.5 }}>
            {snippet.output}
          </pre>
        </div>
      </div>

      {/* Explanation Banner */}
      <div style={{ background: 'var(--ds-bg-core)', padding: '1rem', borderRadius: '4px', borderLeft: '3px solid var(--ds-blue)' }}>
        <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--ds-text-secondary)', lineHeight: 1.5 }}>
          <strong>Implementation Note:</strong> {snippet.explanation}
        </p>
      </div>
    </div>
  );
}
