import navImg from "../assets/logo.png";
import dollarImg from "../assets/Currency.png";

function Navbar({availableBalance}) {
  return (
    <div>
        <div className="navbar max-w-[1200px] mx-auto my-5">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">
            <img src={navImg} alt="" />
          </a>
        </div>
        <div className="flex items-center gap-1.5">
          
            <span>{availableBalance}</span>
            <span>coin</span>
            <img src={dollarImg} alt="" />
          
        </div>
      </div>
    </div>
  )
}

export default Navbar