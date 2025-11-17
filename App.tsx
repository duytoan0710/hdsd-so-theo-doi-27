import React, { useState, useEffect } from 'react';
import MainContent from './components/MainContent';
import Header from './components/Header';
import { PRESENTATION_DATA } from './constants';
import GradebookView from './components/GradebookView';
import GradebookHomeroomView from './components/GradebookHomeroomView';
import GradebookReExaminationView from './components/GradebookReExaminationView';
import TrackingBookInitializationView from './components/TrackingBookInitializationView';
import HomeroomTeacherSignatureView from './components/HomeroomTeacherSignatureView';
import PrincipalSignatureView from './components/PrincipalSignatureView';
import ClerkStampView from './components/ClerkStampView';

const App: React.FC = () => {
  const [showGradebookView, setShowGradebookView] = useState(false);
  const [showGradebookHomeroomView, setShowGradebookHomeroomView] = useState(false);
  const [showGradebookReExaminationView, setShowGradebookReExaminationView] = useState(false);
  const [showTrackingBookInitView, setShowTrackingBookInitView] = useState(false);
  const [showHomeroomTeacherSignatureView, setShowHomeroomTeacherSignatureView] = useState(false);
  const [showPrincipalSignatureView, setShowPrincipalSignatureView] = useState(false);
  const [showClerkStampView, setShowClerkStampView] = useState(false);

  const activeContent = PRESENTATION_DATA[0];

  useEffect(() => {
    const shouldLockScroll = showGradebookView || 
                             showGradebookHomeroomView || 
                             showGradebookReExaminationView || 
                             showTrackingBookInitView || 
                             showHomeroomTeacherSignatureView ||
                             showPrincipalSignatureView ||
                             showClerkStampView;
                             
    if (shouldLockScroll) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showGradebookView, showGradebookHomeroomView, showGradebookReExaminationView, showTrackingBookInitView, showHomeroomTeacherSignatureView, showPrincipalSignatureView, showClerkStampView]);

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      <Header />
      <main className="max-w-screen-xl mx-auto p-4 sm:p-6 lg:p-8">
        {activeContent && <MainContent 
                            data={activeContent} 
                            onShowGradebookView={() => setShowGradebookView(true)}
                            onShowGradebookHomeroomView={() => setShowGradebookHomeroomView(true)}
                            onShowGradebookReExaminationView={() => setShowGradebookReExaminationView(true)}
                            onShowTrackingBookInitView={() => setShowTrackingBookInitView(true)}
                            onShowHomeroomTeacherSignatureView={() => setShowHomeroomTeacherSignatureView(true)}
                            onShowPrincipalSignatureView={() => setShowPrincipalSignatureView(true)}
                            onShowClerkStampView={() => setShowClerkStampView(true)}
                          />}
      </main>
      {showGradebookView && <GradebookView onClose={() => setShowGradebookView(false)} />}
      {showGradebookHomeroomView && <GradebookHomeroomView onClose={() => setShowGradebookHomeroomView(false)} />}
      {showGradebookReExaminationView && <GradebookReExaminationView onClose={() => setShowGradebookReExaminationView(false)} />}
      {showTrackingBookInitView && <TrackingBookInitializationView onClose={() => setShowTrackingBookInitView(false)} />}
      {showHomeroomTeacherSignatureView && <HomeroomTeacherSignatureView onClose={() => setShowHomeroomTeacherSignatureView(false)} />}
      {showPrincipalSignatureView && <PrincipalSignatureView onClose={() => setShowPrincipalSignatureView(false)} />}
      {showClerkStampView && <ClerkStampView onClose={() => setShowClerkStampView(false)} />}
    </div>
  );
};

export default App;