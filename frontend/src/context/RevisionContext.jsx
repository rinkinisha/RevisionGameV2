import { createContext, useContext } from 'react';

const RevisionContext = createContext(null);

export const RevisionProvider = ({ children }) => {
  return (
    <RevisionContext.Provider value={{}}>
      {children}
    </RevisionContext.Provider>
  );
};

export const useRevision = () => {
  const context = useContext(RevisionContext);
  if (!context) {
    throw new Error('useRevision must be used within a RevisionProvider');
  }
  return context;
};

export default RevisionContext;
