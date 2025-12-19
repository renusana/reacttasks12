// Use params Nested route

import { useParams } from "react-router-dom";


const UserPosts = () => {
    const { id } = useParams();


    return (
        <div>
            <h2>User Posts</h2>
            <p>Showing posts of User ID: {id}</p>
        </div>
    );
};


export default UserPosts;