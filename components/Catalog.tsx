interface CatalogProduct {
  tipo: string;
  nombre: string;
  descripcion: string;
  material: string;
  precio_minimo: number;
  precio_maximo: number;
  categorias_count: number;
}

interface CatalogData {
  tipo: string;
  productos: CatalogProduct[];
}

interface CatalogProps {
  catalog: CatalogData;
}

export default function Catalog({ catalog }: CatalogProps) {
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

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-white mb-2">Catálogo de Productos</h3>
        <p className="text-xs text-gray-300 break-words">
          Madereros S.A. ofrece una amplia variedad de productos de madera de alta calidad
        </p>
      </div>

      <div className="space-y-3">
        {catalog.productos.map((producto, index) => (
          <div
            key={index}
            className="bg-gray-800 p-3 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <div className="flex gap-3 min-w-0">
              <div className="flex-shrink-0">
                <img 
                  src={getImagePath(producto.tipo)} 
                  alt={producto.nombre}
                  className="w-24 h-24 object-cover rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-base font-semibold text-white mb-1 break-words">{producto.nombre}</h4>
                <p className="text-xs text-gray-300 mb-1 break-words">{producto.descripcion}</p>
                <p className="text-xs text-gray-400 mb-2 break-words">
                  <span className="font-semibold">Material:</span> {producto.material}
                </p>
                <div className="flex flex-col gap-1 mt-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-gray-400">Desde:</span>
                    <span className="text-sm font-bold text-green-400">
                      {formatPrice(producto.precio_minimo)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-gray-400">Hasta:</span>
                    <span className="text-sm font-bold text-green-400">
                      {formatPrice(producto.precio_maximo)}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  {producto.categorias_count} opciones disponibles
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

