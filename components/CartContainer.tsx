import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRoomContext } from "@livekit/components-react";
import Cart from "./Cart";
import { usePanelManager } from "@/hooks/usePanelManager";

interface CartItem {
  id: string;
  tipo_producto: string;
  categoria: string;
  codigo: string;
  medidas: {
    largo: string;
    ancho: string;
    alto: string;
    capacidad_carga?: string;
    volumen?: string;
  };
  precio: number;
  cantidad: number;
  subtotal_item: number;
}

interface CartData {
  tipo: string;
  items: CartItem[];
  subtotal: number;
}

export default function CartContainer() {
  const [cart, setCart] = useState<CartData | null>(null);
  const room = useRoomContext();
  const { activePanel, openPanel, closePanel } = usePanelManager();
  const isVisible = activePanel === "cart";

  useEffect(() => {
    if (!room) return;

    // Register RPC method to receive cart data
    const handleShowCart = async (data: { payload?: string | CartData }): Promise<string> => {
      try {
        console.log("Received cart RPC data:", data);
        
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
        
        // Validate cart data structure
        if (payload.tipo === "carrito" && payload.items && Array.isArray(payload.items)) {
          setCart(payload as CartData);
          openPanel("cart");
        } else {
          console.error("Invalid cart data structure:", payload);
          return "Error: Invalid cart data structure";
        }
        
        return "Success";
      } catch (error) {
        console.error("Error processing cart data:", error);
        return "Error: " + (error instanceof Error ? error.message : String(error));
      }
    };

    room.localParticipant.registerRpcMethod(
      "client.showCart",
      handleShowCart
    );

    return () => {
      // Clean up RPC method when component unmounts
      room.localParticipant.unregisterRpcMethod("client.showCart");
    };
  }, [room, openPanel]);

  const handleFinalizePurchase = () => {
    // Por ahora no hace nada, como solicitaste
    console.log("Finalizar compra clicked - funcionalidad pendiente");
    // Aquí puedes agregar la lógica de finalización más adelante
  };

  return (
    <AnimatePresence>
      {isVisible && cart && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed right-8 top-16 w-96 max-h-[85vh] bg-gray-900 rounded-lg shadow-lg overflow-hidden flex flex-col"
          style={{ maxWidth: 'calc(100vw - 4rem)' }}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-700 bg-gray-900 flex-shrink-0">
            <h2 className="text-xl font-bold text-white">Carrito de Compra</h2>
            <button 
              onClick={() => closePanel()}
              className="text-gray-400 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>
          </div>
          
          <div className="overflow-y-auto overflow-x-hidden flex-1 p-4">
            <Cart cart={cart} onFinalizePurchase={handleFinalizePurchase} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

