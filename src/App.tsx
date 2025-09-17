
import { useEffect } from 'react'
import './App.css'
import CriptoSearchForm from './components/CriptoSearchForm'
import { useCryptoStore } from './store'
import CryptoPriceDisplay from './components/CryptoPriceDisplay'

function App() {

  const fecthCriptos = useCryptoStore((state) => state.fetchCryptos)
  useEffect(() => {
    fecthCriptos()
  },[])
  
  return (
    <>
      <div className='container'>
        <h1 className='app-title'>
          Cotizador de <span>Criptomonedas</span>
        </h1>
        <div className='content'>
          <CriptoSearchForm/>
          <CryptoPriceDisplay/>
        </div>
      </div>
    </>
  )
}

export default App
