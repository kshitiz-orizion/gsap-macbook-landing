import { create } from "zustand";

const useMacBookStore = create((set)=>({
    color:'#2e2c2e',
    setColor:(color) =>set({color}),

    scale:0.08,
    setScale:(scale) =>set({scale}),

    reset:() =>set({scale:0.08,color:'#2e2c2e'})
}))

export default useMacBookStore