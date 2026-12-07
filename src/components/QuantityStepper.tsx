import React from 'react';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 'md',
}) => {
  const isSmall = size === 'sm';

  const btnCls = [
    'flex items-center justify-center rounded select-none',
    'font-semibold text-gray-500 bg-white border border-gray-300',
    'hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100',
    'disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-gray-300',
    'transition-colors leading-none',
    isSmall ? 'w-[18px] h-[18px] text-[11px]' : 'w-[22px] h-[22px] text-[13px]',
  ].join(' ');

  const valCls = [
    'text-center font-semibold text-gray-800 select-none tabular-nums',
    isSmall ? 'w-[18px] text-[11px]' : 'w-[22px] text-[13px]',
  ].join(' ');

  return (
    <div className="flex items-center gap-[3px]">
      <button
        type="button"
        className={btnCls}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={valCls}>{value}</span>
      <button
        type="button"
        className={btnCls}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
};
