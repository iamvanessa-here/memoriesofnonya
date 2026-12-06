import { useState } from 'react';

const sizes = [18, 21, 24, 27];
const key = 'nonya-text-size';

function savedStep() {
  try {
    const step = Number(localStorage.getItem(key) ?? 1);
    return sizes[step] ? step : 1;
  } catch {
    return 1;
  }
}

// The reader's chosen story text size, remembered between chapters.
export default function useTextSize() {
  const [step, setStep] = useState(savedStep);

  const change = (amount) => {
    const nextStep = Math.min(sizes.length - 1, Math.max(0, step + amount));
    setStep(nextStep);
    try {
      localStorage.setItem(key, nextStep);
    } catch {
      // Storage can be blocked; the size still changes for this page.
    }
  };

  return {
    size: sizes[step],
    smaller: () => change(-1),
    larger: () => change(1),
    isSmallest: step === 0,
    isLargest: step === sizes.length - 1,
  };
}
