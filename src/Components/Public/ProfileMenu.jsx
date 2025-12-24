import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProfileMenu({ onSwitch }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }

    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-9 h-9 rounded-full bg-zinc-800 text-white flex items-center justify-center font-semibold"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Z
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white text-zinc-900 rounded shadow-lg z-50">
          <button
            type="button"
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            onClick={() => {
              onSwitch?.("user");
              navigate("/user");
              setOpen(false);
            }}
          >
            User
          </button>

          <button
            type="button"
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            onClick={() => {
              onSwitch?.("admin");
              navigate("/admin");
              setOpen(false);
            }}
          >
            Admin
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
