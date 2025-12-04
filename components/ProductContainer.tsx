import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRoomContext } from "@livekit/components-react";
import Product, { ProductData } from "./Product";
import { usePanelManager } from "@/hooks/usePanelManager";

export default function ProductContainer() {
  const [product, setProduct] = useState<ProductData | null>(null);
  const room = useRoomContext();
  const { activePanel, openPanel, closePanel } = usePanelManager();
  const isVisible = activePanel === "product";

  useEffect(() => {
    if (!room) return;

    // Register RPC method to receive product data
    const handleShowProduct = async (data: { payload?: string | unknown }): Promise<string> => {
      try {
        console.log("Received product RPC data:", data);
        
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
        
        // Validate product data structure
        if (payload.tipo && payload.nombre && payload.categorias) {
          setProduct(payload as ProductData);
          openPanel("product");
        } else {
          console.error("Invalid product data structure:", payload);
          return "Error: Invalid product data structure";
        }
        
        return "Success";
      } catch (error) {
        console.error("Error processing product data:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
      }
    };

    room.localParticipant.registerRpcMethod(
      "client.showProduct",
      handleShowProduct
    );

    return () => {
      // Clean up RPC method when component unmounts
      room.localParticipant.unregisterRpcMethod("client.showProduct");
    };
  }, [room, openPanel]);

  return (
    <AnimatePresence>
      {isVisible && product && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed right-8 top-16 w-96 max-h-[85vh] bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col"
          style={{ maxWidth: 'calc(100vw - 4rem)' }}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-700 bg-gray-900 flex-shrink-0">
            <h2 className="text-xl font-bold text-white">Información del Producto</h2>
            <button 
              onClick={() => closePanel()}
              className="text-gray-400 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
          </div>
          
          <div className="overflow-y-auto overflow-x-hidden flex-1 p-4">
            <Product product={product} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

