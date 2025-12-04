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

interface CartProps {
  cart: CartData;
  onFinalizePurchase: () => void;
}

export default function Cart({ cart, onFinalizePurchase }: CartProps) {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
      minimumFractionDigits: 2,
    }).format(price);
  };

  const getImagePath = (tipo: string): string => {
    const imageName = tipo === "parihuelas" ? "parihuela.jpg" : "caja.jpg";
    return `/images/${imageName}`;
  };

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400">Tu carrito está vacío</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-white mb-2">Carrito de Compra</h3>
      </div>

      <div className="space-y-3 max-h-[60vh] overflow-y-auto">
        {cart.items.map((item) => (
          <div
            key={item.id}
            className="bg-gray-800 p-3 rounded-lg border border-gray-700"
          >
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <img 
                  src={getImagePath(item.tipo_producto)} 
                  alt={item.categoria}
                  className="w-20 h-20 object-cover rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-sm font-semibold text-white break-words">{item.categoria}</h4>
                  <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{item.codigo}</span>
                </div>
                
                <div className="text-xs text-gray-300 mb-2">
                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <span className="text-gray-400">Largo:</span> {item.medidas.largo}
                    </div>
                    <div>
                      <span className="text-gray-400">Ancho:</span> {item.medidas.ancho}
                    </div>
                    <div>
                      <span className="text-gray-400">Alto:</span> {item.medidas.alto}
                    </div>
                    {item.medidas.capacidad_carga && (
                      <div>
                        <span className="text-gray-400">Capacidad:</span> {item.medidas.capacidad_carga}
                      </div>
                    )}
                    {item.medidas.volumen && (
                      <div>
                        <span className="text-gray-400">Volumen:</span> {item.medidas.volumen}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-700">
                  <div className="text-xs text-gray-400">
                    <span>Cantidad:</span> <span className="text-white font-semibold">{item.cantidad}</span>
                    <span className="ml-2">×</span>
                    <span className="ml-2">{formatPrice(item.precio)}</span>
                  </div>
                  <span className="text-sm font-bold text-green-400">
                    {formatPrice(item.subtotal_item)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 pt-4 mt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-white">Subtotal:</span>
          <span className="text-xl font-bold text-green-400">
            {formatPrice(cart.subtotal)}
          </span>
        </div>
        <button
          onClick={onFinalizePurchase}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
        >
          Finalizar Compra
        </button>
      </div>
    </div>
  );
}

