"use client";

import { useState, useEffect } from "react";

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

interface CotizacionProps {
  cotizacion: CotizacionData;
  onUpdate: (field: string, value: string) => void;
  onEnviar: () => void;
}

export default function Cotizacion({ cotizacion, onUpdate, onEnviar }: CotizacionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState<CotizacionData>(cotizacion);

  useEffect(() => {
    setFormData(cotizacion);
    if (cotizacion.estado === "enviado") {
      setIsSending(false);
    }
  }, [cotizacion]);

  const handleFieldChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    onUpdate(field, value);
  };

  const handleMedidaChange = (medida: string, value: string) => {
    const nuevasMedidas = { ...formData.medidas, [medida]: value };
    setFormData((prev) => ({ ...prev, medidas: nuevasMedidas }));
    // Nota: Las medidas se actualizan a través del backend cuando el usuario habla
  };

  const handleEnviar = () => {
    if (!formData.correo || !formData.telefono) {
      alert("Por favor completa tu correo electrónico y teléfono antes de enviar.");
      return;
    }
    setIsSending(true);
    onEnviar();
  };

  const canEdit = cotizacion.estado !== "enviado" && cotizacion.estado !== "enviando";

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-white mb-2">Cotización Personalizada</h3>
        {cotizacion.estado === "enviado" && (
          <div className="bg-green-900/30 border border-green-700 rounded-lg p-3 mb-4">
            <p className="text-green-400 text-sm font-semibold">
              ✓ Cotización enviada exitosamente
            </p>
            <p className="text-gray-300 text-xs mt-1">
              Recibirás la respuesta en 2 días hábiles
            </p>
          </div>
        )}
        {cotizacion.estado === "enviando" && (
          <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-3 mb-4">
            <p className="text-blue-400 text-sm font-semibold">
              Enviando cotización...
            </p>
            <p className="text-gray-300 text-xs mt-1">
              Por favor confirma verbalmente: &quot;sí, está todo correcto&quot; o &quot;envíalo&quot;
            </p>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {/* Tipo de Producto */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Tipo de Producto
          </label>
          {isEditing && canEdit ? (
            <input
              type="text"
              value={formData.tipo_producto}
              onChange={(e) => handleFieldChange("tipo_producto", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Ej: Ropero, Mueble, Caja especial..."
            />
          ) : (
            <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm">
              {formData.tipo_producto || "Sin especificar"}
            </div>
          )}
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Descripción
          </label>
          {isEditing && canEdit ? (
            <textarea
              value={formData.descripcion}
              onChange={(e) => handleFieldChange("descripcion", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              rows={3}
              placeholder="Describe tu pedido personalizado..."
            />
          ) : (
            <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm min-h-[60px]">
              {formData.descripcion || "Sin descripción"}
            </div>
          )}
        </div>

        {/* Medidas */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Medidas
          </label>
          <div className="space-y-2">
            {Object.entries(formData.medidas).length > 0 ? (
              Object.entries(formData.medidas).map(([medida, valor]) => (
                <div key={medida} className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 capitalize w-20 flex-shrink-0">
                    {medida}:
                  </span>
                  {isEditing && canEdit ? (
                    <input
                      type="text"
                      value={valor}
                      onChange={(e) => handleMedidaChange(medida, e.target.value)}
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <div className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-1 text-white text-sm">
                      {valor}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-xs text-gray-400 italic">
                No se han especificado medidas aún
              </div>
            )}
          </div>
        </div>

        {/* Correo Electrónico */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Correo Electrónico <span className="text-red-400">*</span>
          </label>
          {isEditing && canEdit ? (
            <input
              type="email"
              value={formData.correo}
              onChange={(e) => handleFieldChange("correo", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="tu@email.com"
            />
          ) : (
            <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm">
              {formData.correo || "Sin especificar"}
            </div>
          )}
        </div>

        {/* Teléfono */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Teléfono <span className="text-red-400">*</span>
          </label>
          {isEditing && canEdit ? (
            <input
              type="tel"
              value={formData.telefono}
              onChange={(e) => handleFieldChange("telefono", e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="987654321"
            />
          ) : (
            <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm">
              {formData.telefono || "Sin especificar"}
            </div>
          )}
        </div>
      </div>

      {/* Botones de Acción */}
      {canEdit && (
        <div className="flex gap-2 pt-4 border-t border-gray-700">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Editar Información
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
            >
              Guardar Cambios
            </button>
          )}
          <button
            onClick={handleEnviar}
            disabled={isSending || !formData.correo || !formData.telefono || cotizacion.estado === "enviando"}
            className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
          >
            {cotizacion.estado === "enviando" ? "Enviando..." : "Enviar Cotización"}
          </button>
        </div>
      )}
    </div>
  );
}

