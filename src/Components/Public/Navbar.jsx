import { Link } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

const Navbar = ({ onSwitchMode }) => {
  return (
    <nav className="bg-white text-black px-12 py-5 flex justify-between items-center">
      <h1 className="text-xl font-semibold">
        DecorInn
      </h1>

      <div className="flex items-center gap-6">
        <ul className="flex gap-6">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/category">Products</Link>
          </li>
          <li>
            <Link to="/profile">Guide</Link>
          </li>
          <li>
            <Link to="/cart">Cart</Link>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
          </div>

          <ProfileMenu
            onSwitch={(m) => onSwitchMode && onSwitchMode(m)}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
