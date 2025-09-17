import axios from 'axios'
import { CryptoCurrenciesResponseSchema,CryptoPriceSchema } from '../schema/crypto-schema'
import type { Pair } from '../types'

export async function getCryptos() {
    const url = 'https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD'
    const {data: { Data }} = await axios(url)
    const result = CryptoCurrenciesResponseSchema.safeParse(Data)
    if(result.success){
        return result.data
    }
}


export async function fecthCurrentCryptoPrice(pair : Pair) {
    const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptocurrency}&tsyms=${pair.currency}`
    const {data  : {DISPLAY : dataCripto}} = await axios(url)

    // la información es dinamica segun tipo de moneda y pais por lo cual debe ser dinamica su desestructuración
    // console.log(DISPLAY[pair.currency][pair.criptocurrency])

    const result = CryptoPriceSchema.safeParse(dataCripto[pair.criptocurrency][pair.currency])
  
    if(result.success){
        return result.data
    }
}