import { createContext, useContext, useState, useCallback, ReactNode } from "react";

type PanelType = "product" | "catalog" | "cart" | "cotizacion" | null;

interface PanelManagerContextType {
  activePanel: PanelType;
  openPanel: (type: PanelType) => void;
  closePanel: () => void;
}

const PanelManagerContext = createContext<PanelManagerContextType | undefined>(undefined);

export function PanelManagerProvider({ children }: { children: ReactNode }) {
  const [activePanel, setActivePanel] = useState<PanelType>(null);

  const openPanel = useCallback((type: PanelType) => {
    setActivePanel(type);
  }, []);

  const closePanel = useCallback(() => {
    setActivePanel(null);
  }, []);

  return (
    <PanelManagerContext.Provider value={{ activePanel, openPanel, closePanel }}>
      {children}
    </PanelManagerContext.Provider>
  );
}

export function usePanelManager() {
  const context = useContext(PanelManagerContext);
  if (context === undefined) {
    throw new Error("usePanelManager must be used within a PanelManagerProvider");
  }
  return context;
}

