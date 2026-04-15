import { Link } from 'react-router-dom'
import products from '../data/producst.json'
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


const ProductList = () => {
    return (
        <div className="product-list"> 
             <h2> 상품목록</h2>
             <div className="crad-container">
                {products.map((product: any) => (
                    <Link to={`/products/${product.id}`}>
                    <div key={product.id} className="card">
                      <img
                        src={imageMap[product.image]}
                        alt="{product.name}"
                        className="product-image"
                        />
                        <div className="card-body">
                        <h3 className="crad-title">{product.name}</h3>
                        <p className="card-text">가격 : {product.price}</p>
                        </div>
                     </div>   
                     </Link>
                ))}
             </div>
         </div>
         
    )

}

export default ProductList