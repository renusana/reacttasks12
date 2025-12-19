// Home Page

// Task - 1 [Introduction of Dynamic route]

// A dynamic route contains a placeholder (parameter) in the URL. 
// The actual value changes based on user interaction. 
// Helps in fetching specific data (e.g., /users/5, /products/laptop).
// Use : to define a route parameter (e.g., :id).
// Extract parameters using useParams().

const Home = () => {
    return (
        <div>
            <h2>Home Page</h2>
            <p>Dynamic Routing Demo</p>
        </div>
    );
}


export default Home;