import { texture } from "three/tsl";
import { create } from "zustand";

const useMacBookStore = create((set)=>({
    color:'#adb5bd',
    setColor:(color) =>set({color}),

    scale:0.08,
    setScale:(scale) =>set({scale}),

    texture:'/videos/feature-1.mp4',
    setTexture:(texture)=>set({texture}),

    reset:() =>set({scale:0.08,color:'#adb5bd',texture:'/videos/feature-1.mp4'})
}))

export default useMacBookStore