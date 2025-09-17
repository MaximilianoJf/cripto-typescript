import { create } from 'zustand'
import type { CryptoCurrency, Pair , CryptoPrice} from './types'
import { devtools } from 'zustand/middleware'
import { fecthCurrentCryptoPrice, getCryptos } from './services/CryptoService'


type CryptoStore = {
    cryptocurrencies: CryptoCurrency[],
    result: CryptoPrice,
    loading: boolean,
    fetchCryptos: () => Promise<void>
    fetchData: (Pair : Pair) => Promise<void>
}
// async en JavaScript es una palabra clave que se usa para declarar funciones asíncronas, es decir, 
// funciones que pueden ejecutar código que tarda (por ejemplo, esperar una API, leer un archivo, esperar un temporizador) 
// sin bloquear el resto del programa.


export const useCryptoStore = create<CryptoStore>()(devtools((set) => ({
    cryptocurrencies: [],
    result: {} as CryptoPrice, //Este objeto tratalo como cryptoPrice
    loading: false,
    fetchCryptos: async() =>{
        //await detiene la funcion hasta que finalice getCryptos
        const cryptocurrencies = await getCryptos()
        // console.log hasta que getCrypto haya finalizado
        set(() => ({
            cryptocurrencies
        }))
    },
    fetchData: async (pair) => {
        set(() => ({
            loading: true
        }))
        const  result = await fecthCurrentCryptoPrice(pair)
        set(() => ({
            result, 
            loading: false
        }))
    }
})))


//https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC&tsyms=USD