import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/HomePage.tsx'
import ContextProvider from './context/ContextProvider.tsx'
import SearchPage from './pages/SearchPage.tsx'
import ProductPage from './pages/ProductPage.tsx'
import CategoryPage from './pages/CategoryPage.tsx'
import CartPage from './pages/CartPage.tsx'
import SignUpPage from './pages/SignUpPage.tsx'
import ProfilePage from './pages/ProfilePage.tsx'
import BuyNowPage from './pages/BuyNowPage.tsx'
import OrdersPage from './pages/OrdersPage.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <ContextProvider><App /></ContextProvider>,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "/search",
        element: <SearchPage />
      },
      {
        path: "/product/:id",
        element: <ProductPage />
      },
      {
        path: "/category/:categoryName",
        element: <CategoryPage />
      },
      {
        path: "/cart",
        element: <CartPage />
      },
      {
        path: "/SignUp",
        element: <SignUpPage />
      },
      {
        path: "/profile",
        element: <ProfilePage />
      },
      {
        path: "/buy-now/:id",
        element: <BuyNowPage />
      },
      {
        path: "/orders",
        element: <OrdersPage />
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
