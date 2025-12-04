import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRoomContext } from "@livekit/components-react";
import Catalog from "./Catalog";
import { usePanelManager } from "@/hooks/usePanelManager";

interface CatalogData {
  tipo: string;
  productos: Array<{
    tipo: string;
    nombre: string;
    descripcion: string;
    material: string;
    precio_minimo: number;
    precio_maximo: number;
    categorias_count: number;
  }>;
}

export default function CatalogContainer() {
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const room = useRoomContext();
  const { activePanel, openPanel, closePanel } = usePanelManager();
  const isVisible = activePanel === "catalog";

  useEffect(() => {
    if (!room) return;

    // Register RPC method to receive catalog data
    const handleShowCatalog = async (data: { payload?: string | CatalogData }): Promise<string> => {
      try {
        console.log("Received catalog RPC data:", data);
        
        // Check for the correct property in the RPC data
        if (!data || data.payload === undefined) {
          console.error("Invalid RPC data received:", data);
          return "Error: Invalid RPC data format";
        }
        
        console.log("Parsing payload:", data.payload);
        
        // Parse the payload string into a JSON object
        const payload = typeof data.payload === 'string' 
          ? JSON.parse(data.payload) 
          : data.payload;
        
        // Validate catalog data structure
        if (payload.tipo === "catalogo" && payload.productos && Array.isArray(payload.productos)) {
          setCatalog(payload as CatalogData);
          openPanel("catalog");
        } else {
          console.error("Invalid catalog data structure:", payload);
          return "Error: Invalid catalog data structure";
        }
        
        return "Success";
      } catch (error) {
        console.error("Error processing catalog data:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
      }
    };

    room.localParticipant.registerRpcMethod(
      "client.showCatalog",
      handleShowCatalog
    );

    return () => {
      // Clean up RPC method when component unmounts
      room.localParticipant.unregisterRpcMethod("client.showCatalog");
    };
  }, [room, openPanel]);

  return (
    <AnimatePresence>
      {isVisible && catalog && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed right-8 top-16 w-96 max-h-[85vh] bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col"
          style={{ maxWidth: 'calc(100vw - 4rem)' }}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-700 bg-gray-900 flex-shrink-0">
            <h2 className="text-xl font-bold text-white">Catálogo de Productos</h2>
            <button 
              onClick={() => closePanel()}
              className="text-gray-400 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
          </div>
          
          <div className="overflow-y-auto overflow-x-hidden flex-1 p-4">
            <Catalog catalog={catalog} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

