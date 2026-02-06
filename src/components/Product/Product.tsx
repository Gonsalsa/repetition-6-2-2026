//Cause this file is TSX file means that it is a component.  This means that it must return something
//And that it can return UI elements, which a regular TS file can not do.

interface ProductProps {
    title:string;
    price:number;
}

const Product = ({title, price}:ProductProps) => {

    return (<>

        <h3>{title}</h3>
        <p>{price}</p>

    </>)

}

export default Product;