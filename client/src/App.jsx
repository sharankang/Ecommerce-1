import React, { useEffect, useState } from 'react'
import { fetchProducts } from './services/api'
import ProductCard from './components/ProductCard'
import Filters from './components/Filters'
import Pagination from './components/Pagination'

export default function App() {
  const [productsData, setProductsData] = useState({ products: [], page: 1, totalPages: 1, total: 0, limit:20 })
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({ page: 1, limit: 20, category: 'all', priceMin: undefined, priceMax: undefined, q: '' })

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProducts(filters).then(data => {
      if (!mounted || !data) return
      setProductsData(data)
      setLoading(false)
    }).catch(err=>{
      console.error(err);
      setLoading(false);
    })
    return () => mounted = false
  }, [filters])

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-bold">StayEase Shop — Phase 1</h1>
        <p className="text-sm text-gray-600">Products — showing {productsData.total} items</p>
      </header>

      <main className="max-w-6xl mx-auto">
        <Filters filters={filters} setFilters={setFilters} />

        {loading ? (
          <div className="text-center py-20">Loading...</div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {productsData.products.map(p => <ProductCard key={p._id} p={p} />)}
            </div>

            <Pagination page={productsData.page} totalPages={productsData.totalPages} setPage={(p)=>setFilters(f=>({...f, page: p}))} />
          </>
        )}
      </main>
    </div>
  )
}
