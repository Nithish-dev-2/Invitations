import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WeddingJourney from './app/WeddingJourney'
import { coupleConfig } from './config/wedding'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main>
      <WeddingJourney first={coupleConfig.first} second={coupleConfig.second} />
    </main>
  </StrictMode>
)
