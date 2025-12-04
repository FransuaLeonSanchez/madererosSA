"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRoomContext } from "@livekit/components-react";
import Cotizacion from "./Cotizacion";
import { usePanelManager } from "@/hooks/usePanelManager";

interface CotizacionData {
  id: string;
  nombre_pedido: string;
  tipo_producto: string;
  medidas: Record<string, string>;
  descripcion: string;
  correo: string;
  telefono: string;
  estado: string;
}

export default function CotizacionContainer() {
  const [cotizacion, setCotizacion] = useState<CotizacionData | null>(null);
  const room = useRoomContext();
  const { activePanel, openPanel, closePanel } = usePanelManager();
  const isVisible = activePanel === "cotizacion";

  useEffect(() => {
    if (!room) return;

    // Register RPC method to receive cotizacion data
    const handleShowCotizacion = async (data: { payload?: string | CotizacionData }): Promise<string> => {
      try {
        console.log("Received cotizacion RPC data:", data);
        
        if (!data || data.payload === undefined) {
          console.error("Invalid RPC data received:", data);
          return "Error: Invalid RPC data format";
        }
        
        console.log("Parsing payload:", data.payload);
        
        const payload = typeof data.payload === 'string' 
          ? JSON.parse(data.payload) 
          : data.payload;
        
        if (payload.tipo === "cotizacion") {
          setCotizacion(payload as CotizacionData);
          openPanel("cotizacion");
        } else {
          console.error("Invalid cotizacion data structure:", payload);
          return "Error: Invalid cotizacion data structure";
        }
        
        return "Success";
      } catch (error) {
        console.error("Error processing cotizacion data:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
      }
    };

    // Register RPC method to update cotizacion data
    const handleUpdateCotizacion = async (data: { payload?: string | CotizacionData }): Promise<string> => {
      try {
        console.log("Received update cotizacion RPC data:", data);
        
        if (!data || data.payload === undefined) {
          console.error("Invalid RPC data received:", data);
          return "Error: Invalid RPC data format";
        }
        
        const payload = typeof data.payload === 'string' 
          ? JSON.parse(data.payload) 
          : data.payload;
        
        if (payload.tipo === "cotizacion") {
          setCotizacion(payload as CotizacionData);
          // Keep panel open if it's already open
          if (activePanel === "cotizacion") {
            openPanel("cotizacion");
          }
        }
        
        return "Success";
      } catch (error) {
        console.error("Error updating cotizacion data:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
      }
    };

    // Register RPC method for sending cotizacion
    const handleEnviarCotizacion = async (data: { payload?: string | CotizacionData }): Promise<string> => {
      try {
        console.log("Received enviar cotizacion RPC data:", data);
        
        if (!data || data.payload === undefined) {
          console.error("Invalid RPC data received:", data);
          return "Error: Invalid RPC data format";
        }
        
        const payload = typeof data.payload === 'string' 
          ? JSON.parse(data.payload) 
          : data.payload;
        
        if (payload.tipo === "cotizacion") {
          setCotizacion((prev) => {
            if (prev) {
              return { ...prev, estado: "enviado" };
            }
            return payload as CotizacionData;
          });
        }
        
        return "Success";
      } catch (error) {
        console.error("Error sending cotizacion:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
      }
    };

    room.localParticipant.registerRpcMethod(
      "client.showCotizacion",
      handleShowCotizacion
    );

    room.localParticipant.registerRpcMethod(
      "client.updateCotizacion",
      handleUpdateCotizacion
    );

    room.localParticipant.registerRpcMethod(
      "client.enviarCotizacion",
      handleEnviarCotizacion
    );

    return () => {
      room.localParticipant.unregisterRpcMethod("client.showCotizacion");
      room.localParticipant.unregisterRpcMethod("client.updateCotizacion");
      room.localParticipant.unregisterRpcMethod("client.enviarCotizacion");
    };
  }, [room, openPanel, activePanel]);

  const handleUpdate = (field: string, value: string) => {
    if (!cotizacion) return;
    
    // Update local state immediately for better UX
    setCotizacion((prev) => {
      if (!prev) return null;
      return { ...prev, [field]: value };
    });

    // Send update to backend via RPC (if needed)
    // The backend will handle the update and send back the updated data
  };

  const handleEnviar = async () => {
    if (!cotizacion || !cotizacion.correo || !cotizacion.telefono) {
      alert("Por favor completa tu correo electrónico y teléfono antes de enviar.");
      return;
    }

    // Update estado to "enviando" to show loading state
    setCotizacion((prev) => {
      if (!prev) return null;
      return { ...prev, estado: "enviando" };
    });

    // The backend will handle the actual sending when the user confirms verbally
    // For now, we'll mark it as "enviando" and wait for the backend to confirm
    // The user should confirm verbally: "sí, está todo correcto" or "envíalo"
  };

  return (
    <AnimatePresence>
      {isVisible && cotizacion && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed right-8 top-16 w-96 max-h-[85vh] bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col"
          style={{ maxWidth: 'calc(100vw - 4rem)' }}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-700 bg-gray-900 flex-shrink-0">
            <h2 className="text-xl font-bold text-white">Cotización Personalizada</h2>
            <button 
              onClick={() => closePanel()}
              className="text-gray-400 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
          </div>
          
          <div className="overflow-y-auto overflow-x-hidden flex-1 p-4">
            <Cotizacion 
              cotizacion={cotizacion} 
              onUpdate={handleUpdate}
              onEnviar={handleEnviar}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

