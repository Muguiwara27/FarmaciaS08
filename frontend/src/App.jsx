import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, RoleRoute } from './components/Guards';

import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Medicamentos from './pages/Medicamentos';
import Compras from './pages/Compras';
import Ventas from './pages/Ventas';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/medicamentos" element={<Medicamentos />} />
              
              {/* Compras: ADMIN y ALMACEN */}
              <Route element={<RoleRoute allowedRoles={['ADMIN', 'ALMACEN']} />}>
                <Route path="/compras" element={<Compras />} />
              </Route>
              
              {/* Ventas: ADMIN y VENDEDOR */}
              <Route element={<RoleRoute allowedRoles={['ADMIN', 'VENDEDOR']} />}>
                <Route path="/ventas" element={<Ventas />} />
              </Route>

            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
