import { currencies } from "../data"
import { useCryptoStore } from "../store"
import type { Pair } from "../types"
import { useState, type ChangeEvent } from "react"
import ErrorMessage from "./ErrorMessage"

export default function CriptoSearchForm() {
    const cryptocurrencies = useCryptoStore((state) => state.cryptocurrencies)
    const fetchData = useCryptoStore((state) => state.fetchData)


    const initialPair: Pair = {
        currency: '',
        criptocurrency: ''
    };

    const [pair, setPair] = useState<Pair>(initialPair);

   

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setPair({
            ...pair,
            [e.target.name]: e.target.value
        })
    }

    
    const [error, setError] = useState('')


    const handleSubmit = ( e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(Object.values(pair).includes('')){
            setError('Todos los campos son obligatorios')
            return
        }
        setError('')
        fetchData(pair)
    }

    return (
    <form onSubmit={handleSubmit} className="form">

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <div className='field'>
            <label htmlFor="currency">Moneda:</label>
            <select
                name="currency"
                id="currency"
                onChange={handleChange}
            >
                <option value="">-- Seleccione --</option>
                {currencies.map((currency) => 
                    <option key={currency.code} value={currency.code}>{currency.name}</option>
                )}
                
            </select>
        </div>

        <div className='field'>
            <label htmlFor="criptocurrency">Criptomoneda:</label>
            <select
                name="criptocurrency"
                id="criptocurrency"
                onChange={handleChange}
                disabled={cryptocurrencies.length === 0}
            >
                <option value="">-- Seleccione --</option>
                {cryptocurrencies.map(crypto => (
                    <option key={crypto.CoinInfo.FullName} value={crypto.CoinInfo.Name}>{crypto.CoinInfo.FullName}</option>
                ))}
            </select>
        </div>

        <input type='submit' value='cotizar'></input>
    </form>
  
  )
}
