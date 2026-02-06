
import './App.css'
import Post from './components/Post/Post'
import Product from './components/Product/Product'
import ProductCard from './components/ProductCard/ProductCard'
import type ProductType from './types/Types'

function App() {

  //Usually this object will return a call to a web API
  const localProduct:ProductType = {title:"Sprite", price: 15.99}

  return (
    <>
      <Product title='Cola' price={19.99}/>
      <ProductCard product={localProduct}/>

      <Post id={2}/>
    </>
  )
}

export default App
