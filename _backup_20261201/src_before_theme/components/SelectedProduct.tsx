import {recommendations,type Product} from '../config';
import {ProductArt} from './ProductArt';
export function SelectedProduct({product,purchased,status}:{product:Product;purchased:boolean;status:string}){
 return <section className="selected-product"><h3>{purchased?'AI 已完成購買':'AI 已為您選定的商品'}</h3><div className="selected-product-heading"><ProductArt product={product} small/><div><span className="product-brand">{product.brand}</span><h4>{product.name}</h4><p>NT$ {product.price} · {product.volume} mL</p></div></div><p>{recommendations.find(r=>r.id===product.id)?.reason}</p>{purchased&&<p className="selected-order-status">訂單狀態：{status}</p>}</section>;
}
