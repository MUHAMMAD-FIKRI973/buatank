import React from 'react';
import Icon from '../AppIcon';

const TripProgressIndicator = ({ currentStep = 1, totalSteps = 4, onStepClick }) => {
  const steps = [
    { id: 1, label: 'Pilih Destinasi', icon: 'MapPin' },
    { id: 2, label: 'Atur Jadwal', icon: 'Calendar' },
    { id: 3, label: 'Tambah Detail', icon: 'FileText' },
    { id: 4, label: 'Review', icon: 'CheckCircle' },
  ];

  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="bg-card border-b border-border">
      <div className="px-4 py-4">
        <div className="hidden lg:flex items-center justify-between mb-4">
          {steps?.map((step, index) => (
            <React.Fragment key={step?.id}>
              <button
                onClick={() => onStepClick && onStepClick(step?.id)}
                disabled={step?.id > currentStep}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 magnetic-snap ${
                  step?.id === currentStep
                    ? 'bg-primary text-primary-foreground'
                    : step?.id < currentStep
                    ? 'bg-success/10 text-success hover:bg-success/20' :'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-current/10">
                  <Icon
                    name={step?.id < currentStep ? 'Check' : step?.icon}
                    size={18}
                    strokeWidth={2.5}
                  />
                </div>
                <span className="font-medium">{step?.label}</span>
              </button>
              {index < steps?.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 bg-muted">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{
                      width: step?.id < currentStep ? '100%' : '0%',
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="lg:hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              {steps?.[currentStep - 1]?.label}
            </span>
            <span className="text-sm font-mono text-muted-foreground">
              {currentStep}/{totalSteps}
            </span>
          </div>
          <div className="relative h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-primary transition-all duration-300 spring-transition"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripProgressIndicator;