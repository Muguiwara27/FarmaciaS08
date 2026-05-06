import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Pill, Plus, Search } from 'lucide-react';

export default function Medicamentos() {
  const [medicamentos, setMedicamentos] = useState([]);
  const [loading, setLoading] = useState(true);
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
        setMedicamentos(data.data);
      }
    } catch (error) {
      console.error("Error fetching medicamentos:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStockBadge = (stock) => {
    if (stock > 100) return <span className="badge badge-success">Alto ({stock})</span>;
    if (stock > 20) return <span className="badge badge-warning">Medio ({stock})</span>;
    return <span className="badge badge-danger">Crítico ({stock})</span>;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Inventario de Medicamentos</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Gestiona el catálogo y visualiza el estado del stock en tiempo real.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} /> Nuevo Medicamento
        </button>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="input-group" style={{ margin: 0, flex: 1, flexDirection: 'row', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
            <Search size={18} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Buscar por nombre o marca..." 
              style={{ background: 'transparent', border: 'none', color: 'white', width: '100%', outline: 'none', marginLeft: '0.5rem' }} 
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Código</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Descripción</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Marca / Tipo</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Precio Unit.</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Estado Stock</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center' }}>Cargando datos...</td></tr>
              ) : medicamentos.length === 0 ? (
                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center' }}>No hay medicamentos registrados.</td></tr>
              ) : (
                medicamentos.map(med => (
                  <tr key={med.CodMedicamento} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                    <td style={{ padding: '1rem' }}>#{med.CodMedicamento}</td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ fontWeight: '500', color: 'white' }}>{med.descripcionMed}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{med.Presentacion}</div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ color: 'white' }}>{med.Marca || 'Genérico'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {med.tipoMedicamento?.descripcion || 'Sin tipo'}
                      </div>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--accent-success)', fontWeight: '500' }}>
                      S/ {med.precioVentaUni}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {getStockBadge(med.stock)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
