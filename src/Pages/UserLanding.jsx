import Home from "./Home";

function UserLanding({ products, cart, onBuy, onRemove }) {
  return (
    <main>
      <Home
        products={products}
        cart={cart}
        onBuy={onBuy}
        onRemove={onRemove}
      />
    </main>
  );
}

export default UserLanding;
