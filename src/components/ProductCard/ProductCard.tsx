//A type must be imported with the keyword type after imported
import type Product from "../../types/Types";

//The diffrence between this component and Product is that we do not work with idividual values
//but have an own type that we send the data into.
interface ProductCardProps {
    product: Product
}

const ProductCard = ({product}:ProductCardProps) => {

    //It also works to work with local variables but then they need a data type.
    const description:string = "This is a value we create inside the component"

    return(<>
        <h3>{product.title}</h3>
        <p>{product.price}</p>
        <p>{description}</p>
    </>)

}

export default ProductCard;