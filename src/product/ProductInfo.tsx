import { useParams } from "react-router-dom";
import Products from '../data/producst.json'
import mouse from '../assets/mouse.png'
import keyboard from '../assets/keyboard.png'
import monitor from '../assets/monitor.png'
import usb from '../assets/usb.png'


const imageMap: Record<string,string> = {
    'mouse.png': mouse,
    'keyboard.png': keyboard,
    'monitor.png': monitor,
    'usb.png': usb
}

const ProductInfo = () => {
   const { id } = useParams()

   const product = Products.find((p: any) => p.id === Number(id))

   if(! product) {
     return <p> 상품 없음 </p>
   }

   return(
      <div className="product-info"> 
         <h2> {product.name} </h2>
         <div className="product-details"> 
            <img
              src={imageMap[product.image]}
              alt={product.name}
              className="product-image"
              />
              <div className="product-content">
                <p> {product.description}</p>
                <p className="price"> 기격: {product.price}</p>

              </div>
         </div>

      </div>
   )
}

export default ProductInfo
