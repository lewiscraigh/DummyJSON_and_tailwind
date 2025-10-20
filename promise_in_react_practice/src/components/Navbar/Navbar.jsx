import React, { useContext, useState } from "react";
import random_logo from "../../assets/images/random_logo.svg";
import ProfileDropdown from "../profileDropdown/ProfileDropdown";

function Navbar(){


    const [toggleDropdown, setToggleDropdown] = useState(false);

    function handleDropdown(){
        setToggleDropdown(!toggleDropdown);
    }

    return(
        <>
            <div className="h-15 bg-[#372AAC] flex justify-between items-center">
                <div className="ml-10">
                    <h1 className="text-2xl text-white">The Logo</h1>
                </div>
                <div className="mr-10 relative">
                    <span className="material-symbols-outlined text-white text-[50px]">circle_notifications</span>
                    <span onClick={handleDropdown} className="material-symbols-outlined text-white">account_circle</span>
                    {toggleDropdown ? <ProfileDropdown /> : null}
                </div>
            </div>
            
        </>
    )
}

export default Navbar;