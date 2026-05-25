import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../store/authSlice'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.quantity, 0))
  const token = useSelector((s) => s.auth.token)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">ShopApp</Link>

        <div className="flex items-center gap-4">
          <Link to="/checkout" className="relative">
            <span className="text-gray-700 hover:text-blue-600 transition text-sm font-medium">
             Cart
            </span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {token ? (
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-red-500 transition font-medium"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-sm text-blue-600 font-medium hover:underline">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
