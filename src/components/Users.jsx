// Link Navigation with parameters

import { Link, useNavigate } from "react-router-dom";
import { users } from "../data";


const Users = () => {
    const navigate = useNavigate();


    return (
        <div>
            <h2>Users List</h2>


            {/* Task - 7 Route Navigation with Parameters */}
            {users.map(user => (
                <div key={user.id}>
                    <Link to={`/user/${user.id}/${user.name}`}>{user.name}</Link>
                </div>
            ))}


            <br />


            {/* Task - 8️ Programmatic Navigation */}
            <button onClick={() => navigate('/user/1/Renuka')} style={{ backgroundColor: "green", color: "white" }}>Go To Renuka</button>
        </div>
    );
};


export default Users;