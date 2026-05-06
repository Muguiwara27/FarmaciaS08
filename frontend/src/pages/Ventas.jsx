import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Plus, CheckCircle, AlertTriangle } from 'lucide-react';

export default function Ventas() {
  const [medicamentos, setMedicamentos] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    fetchMedicamentos();
  }, []);

  const fetchMedicamentos = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/medicamentos', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setMedicamentos(data.data.filter(m => m.stock > 0)); // Only show items with stock
      }
    } catch (error) {
      console.error("Error fetching medicamentos:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (med) => {
    const existing = cart.find(item => item.CodMedicamento === med.CodMedicamento);
    if (existing) {
      if (existing.cantidadRequerida < med.stock) {
        setCart(cart.map(item => 
          item.CodMedicamento === med.CodMedicamento 
            ? { ...item, cantidadRequerida: item.cantidadRequerida + 1 }
            : item
        ));
      }
    } else {
      setCart([...cart, { 
        CodMedicamento: med.CodMedicamento, 
        descripcionMed: med.descripcionMed,
        precio: med.precioVentaUni,
        cantidadRequerida: 1,
        maxStock: med.stock
      }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.CodMedicamento !== id));
  };

  const updateQuantity = (id, newQty) => {
    const item = cart.find(i => i.CodMedicamento === id);
    if (!item) return;
    
    const qty = parseInt(newQty) || 1;
    if (qty > item.maxStock) return; // Prevent exceeding stock
    if (qty < 1) return;

    setCart(cart.map(i => 
      i.CodMedicamento === id ? { ...i, cantidadRequerida: qty } : i
    ));
  };

  const total = cart.reduce((sum, item) => sum + (item.precio * item.cantidadRequerida), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setProcessing(true);
    setMessage(null);

    const payload = {
      Motivo: 'Venta Mostrador',
      detalles: cart.map(item => ({
        CodMedicamento: item.CodMedicamento,
        cantidadRequerida: item.cantidadRequerida
      }))
    };

    try {
      const res = await fetch('http://localhost:3000/api/ventas', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (data.success) {
        setMessage({ type: 'success', text: 'Venta registrada con éxito. Stock actualizado.' });
        setCart([]);
        fetchMedicamentos(); // Refresh stock
      } else {
        setMessage({ type: 'error', text: data.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error de conexión al procesar la venta.' });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Punto de Venta</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Selecciona productos y procesa la orden de venta.</p>
      </div>

      {message && (
        <div style={{ 
          padding: '1rem', 
          marginBottom: '1.5rem',
          borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          ...(message.type === 'success' 
            ? { background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', border: '1px solid rgba(16, 185, 129, 0.2)' }
            : { background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)', border: '1px solid rgba(239, 68, 68, 0.2)' })
        }}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertTriangle size={20} />}
          {message.text}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Product Catalog */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             Catálogo Disponible
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {loading ? <p>Cargando catálogo...</p> : medicamentos.map(med => (
              <div 
                key={med.CodMedicamento} 
                style={{ 
                  padding: '1rem', 
                  border: '1px solid var(--border-glass)', 
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-primary)',
                  display: 'flex', flexDirection: 'column', gap: '0.5rem',
                  cursor: 'pointer', transition: 'all var(--transition-fast)'
                }}
                onClick={() => addToCart(med)}
                onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-glass)'}
              >
                <div style={{ fontWeight: '600' }}>{med.descripcionMed}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Stock: {med.stock} unid.</div>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid var(--border-glass)' }}>
                  <span style={{ color: 'var(--accent-success)', fontWeight: 'bold' }}>S/ {med.precioVentaUni}</span>
                  <div style={{ background: 'var(--bg-glass)', padding: '0.25rem', borderRadius: '50%' }}>
                    <Plus size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Cart */}
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 150px)', position: 'sticky', top: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={20} /> Resumen de Venta
          </h2>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
                El carrito está vacío
              </div>
            ) : (
              cart.map(item => (
                <div key={item.CodMedicamento} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px dashed var(--border-glass)' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '500', fontSize: '0.875rem' }}>{item.descripcionMed}</div>
                    <div style={{ color: 'var(--accent-success)', fontSize: '0.75rem' }}>S/ {item.precio} c/u</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input 
                      type="number" 
                      min="1" 
                      max={item.maxStock}
                      value={item.cantidadRequerida}
                      onChange={(e) => updateQuantity(item.CodMedicamento, e.target.value)}
                      style={{ width: '60px', background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', color: 'white', padding: '0.25rem', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}
                    />
                    <button 
                      onClick={() => removeFromCart(item.CodMedicamento)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer', padding: '0.25rem' }}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
              <span>Total:</span>
              <span className="text-gradient">S/ {total.toFixed(2)}</span>
            </div>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%' }}
              disabled={cart.length === 0 || processing}
              onClick={handleCheckout}
            >
              {processing ? 'Procesando...' : 'Completar Venta'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
