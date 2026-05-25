import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'

const LIMIT = 12

export default function HomePage() {
  const dispatch = useDispatch()

  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState({})

  // Fetch categories once
  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then((r) => r.json())
      .then((data) => setCategories(data))
  }, [])

  // Fetch products when page or category changes
  useEffect(() => {
    setLoading(true)
    const skip = (page - 1) * LIMIT
    const url = selectedCategory
      ? `https://dummyjson.com/products/category/${selectedCategory}?limit=${LIMIT}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`

    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products)
        setTotal(data.total)
        setLoading(false)
      })
  }, [page, selectedCategory])

  const totalPages = Math.ceil(total / LIMIT)

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat)
    setPage(1)
  }

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    setAdded((prev) => ({ ...prev, [product.id]: true }))
    setTimeout(() => setAdded((prev) => ({ ...prev, [product.id]: false })), 1200)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => handleCategoryChange('')}
          className={`px-3 py-1 rounded-full text-sm border transition ${
            selectedCategory === ''
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => handleCategoryChange(cat.slug)}
            className={`px-3 py-1 rounded-full text-sm border transition capitalize ${
              selectedCategory === cat.slug
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading products...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-3 flex flex-col flex-1">
                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1">{product.title}</h3>
                <p className="text-xs text-gray-400 mb-2 capitalize">{product.category}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-blue-600 font-bold text-sm">${product.price}</span>
                  <span className="text-xs text-yellow-500">★ {product.rating}</span>
                </div>
                <button
                  onClick={() => handleAddToCart(product)}
                  className={`mt-2 w-full py-1.5 rounded-lg text-sm font-medium transition ${
                    added[product.id]
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {added[product.id] ? 'Added ✓' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded border text-sm disabled:opacity-40 hover:bg-gray-100"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded border text-sm ${
                p === page ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded border text-sm disabled:opacity-40 hover:bg-gray-100"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
