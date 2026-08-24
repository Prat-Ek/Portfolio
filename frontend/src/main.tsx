import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from "sonner";
import RouterConfig from './router/RouterConfig';
import "./assets/css/global.css"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <RouterConfig/>
      <Toaster position="top-right" richColors />
  </StrictMode>,
)
