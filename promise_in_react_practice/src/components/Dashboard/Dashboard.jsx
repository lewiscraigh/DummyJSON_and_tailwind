import React, { useContext } from "react";
import { UserAuthContext } from "../../context/userAuthProvider/UserAuthProvider";

function Dashboard(){

    // Show user details on the dashboard
    // Create absolute positioned dropdown when clicking on user icon
    // Be able to logout from user icon dropdown

    //Move onto next stage (react router or clerk)

    const userInfo = {
        username: "lewisthebest",
        email: "lewisnumber1@gmail.com",
        firstName: "Lewis",
        lastName: "Hayler",
        gender: "Male",
    }


    return(
        <>
            <div className="flex flex-col w-full">
                <div className="bg-[#1E2939] text-2xl pt-2 pb-3 w-full">
                    <h2 className="text-white font-medium ml-10">Dashboard</h2>
                </div>
                <div className="bg-[#101828] flex-1">
                    <div className="bg-[#151D2C] w-[92%] min-h-[700px] mx-auto mt-10 text-white text-2xl pt-20 pl-8">
                        <p>Username: {userInfo.username}</p>
                        <p>Email: {userInfo.email}</p>
                        <p>First Name: {userInfo.firstName}</p>
                        <p>Last Name: {userInfo.lastName}</p>
                        <p>Gender: {userInfo.gender}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard;