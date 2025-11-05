import React from 'react'
import AxiosInstance from '../Instance/AxiosInstance'
export const ApiProductData = async () => {
   let res = await AxiosInstance.get('/products')
   return res.data
}
