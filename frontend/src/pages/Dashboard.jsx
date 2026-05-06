import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Pill, ShoppingCart, TrendingUp, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({ meds: 0, bajoStock: 0, compras: 0, ventas: 0 });

  useEffect(() => {
    // Basic dashboard stats fetching
    Promise.all([
      fetch('http://localhost:3000/api/medicamentos', { headers: { 'Authorization': `Bearer ${token}` } }).then(res => res.json()),
      fetch('http://localhost:3000/api/compras', { headers: { 'Authorization': `Bearer ${token}` } }).then(res => res.json()),
      fetch('http://localhost:3000/api/ventas', { headers: { 'Authorization': `Bearer ${token}` } }).then(res => res.json()),
    ]).then(([medsRes, comprasRes, ventasRes]) => {
      let medsCount = 0;
      let bajoStockCount = 0;
      if (medsRes.success) {
        medsCount = medsRes.data.length;
        bajoStockCount = medsRes.data.filter(m => m.stock <= 20).length;
      }
      setStats({
        meds: medsCount,
        bajoStock: bajoStockCount,
        compras: comprasRes.success ? comprasRes.data.length : 0,
        ventas: ventasRes.success ? ventasRes.data.length : 0
      });
    }).catch(console.error);
  }, [token]);

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Hola, {user?.nombre} 👋</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
        Aquí tienes un resumen de la actividad de PharmaCore hoy.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <StatCard icon={<Pill size={24} />} title="Total Medicamentos" value={stats.meds} color="var(--accent-primary)" />
        <StatCard icon={<AlertCircle size={24} />} title="Alertas de Stock" value={stats.bajoStock} color="var(--accent-danger)" />
        <StatCard icon={<ShoppingCart size={24} />} title="Órdenes de Compra" value={stats.compras} color="var(--accent-warning)" />
        <StatCard icon={<TrendingUp size={24} />} title="Ventas Registradas" value={stats.ventas} color="var(--accent-success)" />
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Accesos Rápidos</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary" onClick={() => window.location.href='/ventas'}>Nueva Venta</button>
          <button className="btn btn-secondary" onClick={() => window.location.href='/compras'}>Registrar Compra</button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color }) {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
      <div style={{ 
        width: '50px', height: '50px', 
        borderRadius: '50%', 
        background: `rgba(255,255,255,0.05)`, 
        border: `1px solid ${color}40`,
        color: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {icon}
      </div>
      <div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{title}</div>
        <div style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'white' }}>{value}</div>
      </div>
    </div>
  );
}
