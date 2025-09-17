import React from 'react';

interface StepperProps {
    steps: Array<{
        id: string;
        label: string;
        completed?: boolean;
    }>;
    currentStep: number;
}

export default function Stepper({ steps, currentStep }: StepperProps) {
    return (
        <div className="w-full bg-white border-b border-[var(--divider)]">
            <div className="mx-auto max-w-[1280px] px-4 lg:px-8 h-12 md:h-14 flex items-center gap-4 md:gap-8 overflow-x-auto">
                <div className="flex items-center gap-4 md:gap-8 min-w-max md:min-w-0 w-full">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className="flex items-center gap-2 md:gap-3 text-xs md:text-[15px] text-[var(--ink-subtle)] shrink-0 leading-none">
                            <div className={`w-6 h-6 md:w-7 md:h-7 rounded-full grid place-items-center border ${
                                index <= currentStep 
                                    ? 'bg-[var(--brand-yellow)] text-black border-transparent' 
                                    : 'border-[var(--brand-yellow)] bg-white'
                            }`}>
                                <span className="text-xs font-medium">{index + 1}</span>
                            </div>
                            <span className={`whitespace-nowrap ${
                                index <= currentStep 
                                    ? 'text-[var(--ink-base)] font-medium' 
                                    : 'text-[var(--ink-subtle)]'
                            }`}>
                                {step.label}
                            </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div className={`h-[1px] ${index < currentStep ? 'bg-[var(--brand-yellow)]' : 'bg-[var(--divider)]'} w-10 md:flex-1`} />
                        )}
                    </React.Fragment>
                ))}
                </div>
            </div>
        </div>
    );
}