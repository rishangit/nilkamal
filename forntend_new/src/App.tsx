import { Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { RootState } from './store'
import ComponentShowcase from './components/shared/ComponentShowcase'
import { LoginPage } from './components/auth/login'
import { AdminLayout, Dashboard, Products, ProductDetail } from './components/admin'
import { useAuthActions } from './hooks/useAuthActions'

function App() {
  const theme = useSelector((state: RootState) => state.ui.theme)
  const { initialize, isInitialized } = useAuthActions()

  // Initialize auth state on app load
  useEffect(() => {
    if (!isInitialized) {
      initialize()
    }
  }, [initialize, isInitialized])

  return (
    <div 
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: theme.background,
        color: theme.text
      }}
    >
      <Routes>
        <Route path="/" element={<ComponentShowcase />} />
        <Route path="/showcase" element={<ComponentShowcase />} />
        <Route path="/admin/login" element={<LoginPage />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          {/* Redirect to dashboard if no specific route */}
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
