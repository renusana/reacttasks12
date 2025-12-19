// Task 11, 12, 13, 9 covered

import { useParams } from "react-router-dom";
import { users } from "../data";
import { useEffect, useState } from "react";


const UserDetails = () => {
    const { id, name } = useParams();
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState("");


    useEffect(() => {
        setUserData(null);
        setError("");


        // Task-10 Validation
        if (!id || isNaN(id)) {
            setError("Invalid or Missing User ID");
            return;
        }

        const user = users.find(u => u.id === Number(id));


        if (!user) {
            setError("User Not Found");
            return;
        }

        // Task-12 Filter Data by Route Param
        setUserData(user);


        // Task - 13 Cleanup
        return () => setUserData(null);
    }, [id]);


    return (
        <div>
            <h2>User Details Page</h2>

            {/* Task - 9 Default value if name missing */}
            <h3>Name: {name || "Guest User"}</h3>


            <h3>User ID: {id || "No ID"}</h3>


            {error && <p style={{ color: "red" }}>{error}</p>}


            {userData && (
                <div>
                    <p><b>User Name:</b> {userData.name}</p>
                    <p><b>Email:</b> {userData.email}</p>
                </div>
            )}
        </div>
    );
};


export default UserDetails;