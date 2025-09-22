import navImg from "../assets/logo.png";
import dollarImg from "../assets/Currency.png";

function Navbar() {
  return (
    <div>
        <div className="navbar max-w-[1200px] mx-auto my-5">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">
            <img src={navImg} alt="" />
          </a>
        </div>
        <div className="flex items-center">
          <button className="btn btn-square btn-ghost">
            <span>600000000</span>
            <span>coin</span>
            <img src={dollarImg} alt="" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar