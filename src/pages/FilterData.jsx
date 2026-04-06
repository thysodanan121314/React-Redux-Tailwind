import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'

const FilterData = () => {
    const products=useSelector(state=>state.product.filteredData)
  return (
    <div className='container py-5'>
        {/* {products.map(product=>(
            <div key={product.id}>
                <h2>{product.name}</h2>
                <p>{product.price}</p>
            </div>
        ))} */}
        <h2 className=' text-center p-10 font-bold text-3xl '>Product</h2>
        <div className=" gap-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
    </div>
  )
}

export default FilterData
