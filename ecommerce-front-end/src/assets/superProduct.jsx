import ProductCard from "./productCard";

export default function SuperProduct(){
    return(
        <div>
         {/*  <h1>Feature Product of the week!!!</h1> */}
            <ProductCard
                    name = "Samsung Galaxy S24"
                    price = "$5000"
                    image = "https://picsum.photos/id/2/200/300"
            />
        </div>
    )
}