import React from 'react';
import { steps } from '../data/products';
import { AccordionStep } from './AccordionStep';
import { useBundleStore } from '../store/bundleStore';

export const BuilderPanel: React.FC = () => {
  const { activeStep, setActiveStep } = useBundleStore();

  const handleToggle = (stepId: number) => {
    // Toggle: clicking the open step closes it; clicking a closed step opens it
    setActiveStep(activeStep === stepId ? 0 : stepId);
  };

  const handleNext = (currentStepId: number) => {
    const nextStepId = currentStepId + 1;
    if (nextStepId <= steps.length) {
      setActiveStep(nextStepId);
      // Smooth-scroll to the next step after state update
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(`builder-step-${nextStepId}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
      });
    } else {
      // Last step — close all; user can scroll to review
      setActiveStep(0);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {steps.map((step) => (
        <div key={step.id} id={`builder-step-${step.id}`}>
          <AccordionStep
            step={step}
            isOpen={activeStep === step.id}
            stepNumber={step.id}
            totalSteps={steps.length}
            onToggle={() => handleToggle(step.id)}
            onNext={() => handleNext(step.id)}
            isLast={step.id === steps.length}
          />
        </div>
      ))}
    </div>
  );
};
