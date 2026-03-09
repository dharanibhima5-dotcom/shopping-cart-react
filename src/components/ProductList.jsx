function ProductList() {

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  const styles = {
    container: {
      textAlign: "center"
    },

    productBox: {
      display: "flex",
      justifyContent: "center",
      gap: "20px"
    },

    card: {
      background: "white",
      padding: "20px",
      width: "200px",
      borderRadius: "10px",
      boxShadow: "0 0 10px gray"
    },

    button: {
      background: "blue",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "5px",
      cursor: "pointer"
    }
  };

  return (

    <div style={styles.container}>

      <h2>Products</h2>

      <div style={styles.productBox}>

        {products.map(function(item){

          return(

            <div key={item.id} style={styles.card}>

              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <button style={styles.button}>
                Add to Cart
              </button>

            </div>

          )

        })}

      </div>

    </div>

  )

}

export default ProductList