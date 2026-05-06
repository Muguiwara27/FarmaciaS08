import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { PackagePlus, CheckCircle, AlertTriangle } from 'lucide-react';

export default function Compras() {
  const [laboratorios, setLaboratorios] = useState([]);
  const [medicamentos, setMedicamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState(null);
  
  const [formData, setFormData] = useState({
    CodLab: '',
    NrofacturaProv: '',
    detalles: [{ CodMedicamento: '', cantidad: 1, precio: 0 }]
  });

  const { token } = useAuth();

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:3000/api/laboratorios', { headers: { 'Authorization': `Bearer ${token}` } }).then(res => res.json()),
      fetch('http://localhost:3000/api/medicamentos', { headers: { 'Authorization': `Bearer ${token}` } }).then(res => res.json())
    ]).then(([labsRes, medsRes]) => {
      if (labsRes.success) setLaboratorios(labsRes.data);
      if (medsRes.success) setMedicamentos(medsRes.data);
      setLoading(false);
    }).catch(console.error);
  }, [token]);

  const handleAddDetalle = () => {
    setFormData({
      ...formData,
      detalles: [...formData.detalles, { CodMedicamento: '', cantidad: 1, precio: 0 }]
    });
  };

  const handleDetalleChange = (index, field, value) => {
    const newDetalles = [...formData.detalles];
    newDetalles[index][field] = value;
    setFormData({ ...formData, detalles: newDetalles });
  };

  const handleRemoveDetalle = (index) => {
    const newDetalles = formData.detalles.filter((_, i) => i !== index);
    setFormData({ ...formData, detalles: newDetalles });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.CodLab) {
      setMessage({ type: 'error', text: 'Seleccione un laboratorio.' });
      return;
    }
    
    setProcessing(true);
    setMessage(null);

    try {
      const res = await fetch('http://localhost:3000/api/compras', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (data.success) {
        setMessage({ type: 'success', text: 'Orden de compra registrada. Stock de medicamentos incrementado.' });
        setFormData({ CodLab: '', NrofacturaProv: '', detalles: [{ CodMedicamento: '', cantidad: 1, precio: 0 }] });
      } else {
        setMessage({ type: 'error', text: data.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al registrar la compra.' });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Registro de Compras</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Ingresa nuevas facturas de proveedores para aumentar el stock.</p>
      </div>

      {message && (
        <div style={{ 
          padding: '1rem', marginBottom: '1.5rem', borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          ...(message.type === 'success' 
            ? { background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', border: '1px solid rgba(16, 185, 129, 0.2)' }
            : { background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)', border: '1px solid rgba(239, 68, 68, 0.2)' })
        }}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertTriangle size={20} />}
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="input-group">
            <label className="input-label">Laboratorio Proveedor</label>
            <select 
              className="input-field" 
              value={formData.CodLab} 
              onChange={e => setFormData({...formData, CodLab: e.target.value})}
              required
            >
              <option value="">-- Seleccione un Laboratorio --</option>
              {laboratorios.map(lab => (
                <option key={lab.CodLab} value={lab.CodLab}>{lab.razonSocial}</option>
              ))}
            </select>
          </div>
          
          <div className="input-group">
            <label className="input-label">Nro. Factura Proveedor</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ej: F001-000452"
              value={formData.NrofacturaProv}
              onChange={e => setFormData({...formData, NrofacturaProv: e.target.value})}
            />
          </div>
        </div>

        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.125rem' }}>Detalle de Productos</h3>
          <button type="button" onClick={handleAddDetalle} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            <PackagePlus size={16} /> Agregar Fila
          </button>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
          {formData.detalles.map((detalle, index) => (
            <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '1rem', marginBottom: '1rem', alignItems: 'end' }}>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Medicamento</label>
                <select 
                  className="input-field" 
                  value={detalle.CodMedicamento} 
                  onChange={e => handleDetalleChange(index, 'CodMedicamento', e.target.value)}
                  required
                >
                  <option value="">Seleccione...</option>
                  {medicamentos.map(med => (
                    <option key={med.CodMedicamento} value={med.CodMedicamento}>{med.descripcionMed}</option>
                  ))}
                </select>
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Cantidad ingresa</label>
                <input 
                  type="number" min="1" className="input-field" 
                  value={detalle.cantidad}
                  onChange={e => handleDetalleChange(index, 'cantidad', e.target.value)}
                  required
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Costo Unit. (S/)</label>
                <input 
                  type="number" step="0.01" min="0" className="input-field" 
                  value={detalle.precio}
                  onChange={e => handleDetalleChange(index, 'precio', e.target.value)}
                  required
                />
              </div>
              <button 
                type="button"
                onClick={() => handleRemoveDetalle(index)}
                disabled={formData.detalles.length === 1}
                className="btn btn-danger"
                style={{ padding: '0.75rem' }}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary" disabled={loading || processing} style={{ width: '200px' }}>
            {processing ? 'Guardando...' : 'Registrar Compra'}
          </button>
        </div>
      </form>
    </div>
  );
}
