import { FiLogOut } from "react-icons/fi";

const LogOut = ({ logout }) => {
  return (
    <div>
      <FiLogOut
        onClick={logout}
        size={22}
        className=" text-green-400 cursor-pointer hover:text-white transition hidden md:block"
      />
    </div>
  );
};

export default LogOut;
