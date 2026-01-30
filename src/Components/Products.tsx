
interface ProductInterface {
  [phone: string]: number
}

const productsList: ProductInterface = {
  'iPhone 14' : 1000,
   'iPhone 15' : 1250,
   'Samsung s23 Ultra' : 1100
};

function Products(props) {
  console.log(props.tax)
  return (
      <>
         
          { Object.entries(productsList).map( ([Phone, price]) => (
             <p> {Phone}, price: ${price} with tax: ${ calculateTax(price, props.tax)} </p>
        )) }


          {/* productsList.map(phone => {*/}
          {/* <p> { phone }, tax: { props.tax} </p>*/}
          {/* })}*/}
   
      </>
  );
}

function calculateTax(price, tax): number {
  return ((price*tax)/100)+price;
}


export default Products;