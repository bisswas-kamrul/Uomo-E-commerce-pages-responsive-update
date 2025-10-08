import { configureStore } from '@reduxjs/toolkit'
import AddtoCart from "../AddTocartFolder/AddtoCart"


export const store = configureStore({
  reducer: {
    AddtoCart:AddtoCart
  },
})