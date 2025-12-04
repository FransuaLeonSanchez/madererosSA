export interface ProductCategory {
  tipo: string;
  medidas: {
    largo: string;
    ancho: string;
    alto: string;
    capacidad_carga?: string;
    volumen?: string;
  };
  precio: number | string;
  codigo: string;
  nota?: string;
}

export interface ProductData {
  tipo: string;
  nombre: string;
  descripcion: string;
  material: string;
  caracteristicas: string[];
  categorias: ProductCategory[];
}

interface ProductProps {
  product: ProductData;
}

export default function Product({ product }: ProductProps) {
  const formatPrice = (price: number | string): string => {
    if (typeof price === "string") return price;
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
        <div className="mb-3">
          <img 
            src={getImagePath(product.tipo)} 
            alt={product.nombre}
            className="w-full h-48 object-cover rounded-lg mb-3"
            onError={(e) => {
              // Si la imagen no existe, ocultar el elemento
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2 break-words">{product.nombre}</h3>
        <p className="text-sm text-gray-300 mb-2 break-words">{product.descripcion}</p>
        <p className="text-xs text-gray-400 break-words">
          <span className="font-semibold">Material:</span> {product.material}
        </p>
      </div>

      <div>
        <h4 className="text-md font-semibold text-white mb-2">Características:</h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
          {product.caracteristicas.map((caracteristica, index) => (
            <li key={index}>{caracteristica}</li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-md font-semibold text-white mb-2">Opciones disponibles:</h4>
        <div className="space-y-3">
          {product.categorias.map((categoria, index) => (
            <div
              key={index}
              className="bg-gray-800 p-3 rounded border border-gray-700"
            >
              <div className="flex justify-between items-start mb-2 gap-2">
                <h5 className="text-sm font-semibold text-white break-words flex-1">{categoria.tipo}</h5>
                <span className="text-xs text-gray-400 flex-shrink-0">{categoria.codigo}</span>
              </div>
              
              <div className="text-xs text-gray-300 mb-2">
                <div className="grid grid-cols-2 gap-1">
                  <div>
                    <span className="text-gray-400">Largo:</span> {categoria.medidas.largo}
                  </div>
                  <div>
                    <span className="text-gray-400">Ancho:</span> {categoria.medidas.ancho}
                  </div>
                  <div>
                    <span className="text-gray-400">Alto:</span> {categoria.medidas.alto}
                  </div>
                  {categoria.medidas.capacidad_carga && (
                    <div>
                      <span className="text-gray-400">Capacidad:</span> {categoria.medidas.capacidad_carga}
                    </div>
                  )}
                  {categoria.medidas.volumen && (
                    <div>
                      <span className="text-gray-400">Volumen:</span> {categoria.medidas.volumen}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Precio:</span>
                  <span className="text-sm font-bold text-green-400">
                    {formatPrice(categoria.precio)}
                  </span>
                </div>
                {categoria.nota && (
                  <p className="text-xs text-yellow-400 mt-1">{categoria.nota}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

