import React, { useEffect, useRef } from 'react';
import type { StepData } from '../types';
import InfoCard from './InfoCard';

interface MainContentProps {
  data: StepData;
  onShowGradebookView: () => void;
  onShowGradebookHomeroomView: () => void;
  onShowGradebookReExaminationView: () => void;
  onShowTrackingBookInitView: () => void;
  onShowHomeroomTeacherSignatureView: () => void;
  onShowPrincipalSignatureView: () => void;
  onShowClerkStampView: () => void;
}

const MainContent: React.FC<MainContentProps> = ({ 
  data, 
  onShowGradebookView, 
  onShowGradebookHomeroomView, 
  onShowGradebookReExaminationView, 
  onShowTrackingBookInitView, 
  onShowHomeroomTeacherSignatureView, 
  onShowPrincipalSignatureView,
  onShowClerkStampView
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleContentClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        if (target.closest('button')) {
            const button = target.closest('button')!;
            if (button.dataset.view === 'gradebook-subject') {
                onShowGradebookView();
            } else if (button.dataset.view === 'gradebook-homeroom') {
                onShowGradebookHomeroomView();
            } else if (button.dataset.view === 'gradebook-re-examination') {
                onShowGradebookReExaminationView();
            } else if (button.dataset.view === 'tracking-book-init') {
                onShowTrackingBookInitView();
            } else if (button.dataset.view === 'homeroom-teacher-signature') {
                onShowHomeroomTeacherSignatureView();
            } else if (button.dataset.view === 'principal-signature') {
                onShowPrincipalSignatureView();
            } else if (button.dataset.view === 'clerk-stamp') {
                onShowClerkStampView();
            }
        }
    };

    const contentElement = contentRef.current;
    if (!contentElement) return;

    contentElement.addEventListener('click', handleContentClick);
    
    // New logic for interactive timeline
    const timelineContainer = contentElement.querySelector('#interactive-timeline-container');
    let handleStepClick: ((event: Event) => void) | null = null;

    if (timelineContainer) {
        const steps = timelineContainer.querySelectorAll<HTMLElement>('[data-step-index]');
        
        const setActiveStep = (index: number | null) => {
            steps.forEach((step, i) => {
                if (index !== null && i === index) {
                    step.classList.add('is-active');
                } else {
                    step.classList.remove('is-active');
                }
            });
        };

        // Set initial active step
        setActiveStep(0);

        handleStepClick = (event: Event) => {
            const target = event.target as HTMLElement;
            const stepCard = target.closest<HTMLElement>('[data-step-index]');
            if (stepCard) {
                const index = parseInt(stepCard.dataset.stepIndex!, 10);
                setActiveStep(index);
            }
        };

        timelineContainer.addEventListener('click', handleStepClick);
    }


    return () => {
        contentElement.removeEventListener('click', handleContentClick);
        if (timelineContainer && handleStepClick) {
            timelineContainer.removeEventListener('click', handleStepClick);
        }
    };
  }, [data, onShowGradebookView, onShowGradebookHomeroomView, onShowGradebookReExaminationView, onShowTrackingBookInitView, onShowHomeroomTeacherSignatureView, onShowPrincipalSignatureView, onShowClerkStampView]);


  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg" ref={contentRef}>
      <div className="flex flex-col space-y-8">
        {data.subsections.map((subsection, index) => (
          <div key={index}>
            <div className="text-center p-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-white tracking-wide">{subsection.title}</h3>
            </div>

            {subsection.description && (
              <div 
                className="mt-6 text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: subsection.description }}
              />
            )}

            {subsection.card && (
              <div className="mt-6">
                <InfoCard card={subsection.card} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainContent;