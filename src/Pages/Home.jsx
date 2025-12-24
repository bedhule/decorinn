import { Link } from "react-router-dom";
import ProductName from "../Components/Public/ProductName";
import Category from "./Category";
import SearchBar from "./SearchBar";
import Profile from "./Profile";

const Home = ({ cart, onBuy, onRemove }) => {
  return (
    <>
      <ProductName />

      <section className="px-16 pt-16">
        <div className="flex justify-between mb-8">
          <h2 className="text-2xl font-semibold">Featured</h2>
          <Link
            to="/category"
            className="text-sm text-gray-600 hover:underline"
          >
            view all
          </Link>
        </div>
      </section>

      <Category cart={cart} onBuy={onBuy} onRemove={onRemove} />

      <SearchBar />
      <Profile />
    </>
  );
};

export default Home;
