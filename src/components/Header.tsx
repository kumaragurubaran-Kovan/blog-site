import { Link } from "react-router-dom";
import { BsPencilSquare } from "react-icons/bs";

function Header(){


    return(
        <div className="flex justify-between items-center px-20 py-2 border-b-1 border-gray-300">
            <Link to="/">
                BLOGGER
            </Link>
            <div className="flex gap-6">
                <Link to="/write" className="cursor-pointer flex items-center gap-2">
                    <BsPencilSquare/> Write
                </Link>
                <input className="bg-white p-1 pl-6 rounded-sm border-1 border-gray-300" placeholder="Search"/>
            </div>
        </div>
    )
}

export default Header;