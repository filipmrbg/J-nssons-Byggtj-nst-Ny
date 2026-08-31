import React, { createContext, useContext, useState, ReactNode } from 'react';
import CallModal from '../components/CallModal';

interface CallModalContextType {
  openCallModal: () => void;
  closeCallModal: () => void;
  isCallModalOpen: boolean;
  handleCallClick: (e?: React.MouseEvent) => void;
}

const CallModalContext = createContext<CallModalContextType | undefined>(undefined);

export function CallModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCallModal = () => setIsOpen(true);
  const closeCallModal = () => setIsOpen(false);

  const handleCallClick = (e?: React.MouseEvent) => {
    // If desktop (width > 768px), intercept and open the sleek CallModal
    if (window.innerWidth > 768) {
      if (e) e.preventDefault();
      setIsOpen(true);
    }
    // On mobile screens, default href="tel:..." takes over to launch the phone dialer directly
  };

  return (
    <CallModalContext.Provider value={{ openCallModal, closeCallModal, isCallModalOpen: isOpen, handleCallClick }}>
      {children}
      <CallModal isOpen={isOpen} onClose={closeCallModal} />
    </CallModalContext.Provider>
  );
}

const defaultContext: CallModalContextType = {
  openCallModal: () => {},
  closeCallModal: () => {},
  isCallModalOpen: false,
  handleCallClick: () => {},
};

export function useCallModal() {
  const context = useContext(CallModalContext);
  return context || defaultContext;
}
