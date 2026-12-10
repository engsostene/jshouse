//this is a basic fie for learning files of react and codes 

// learning static rendering
function App(){
    return(
        <div>
            <h1>Welcome to learning React</h1>
            <p>Learned by sostene </p>
        </div>
    );
}
export default App; //everytime this component renders it display the same thing 

// dynamic component rendering
//we have to ask user to log in if not logged in
// 1. ternary operator

function LogAppApp(){
    const isLoggedIn = true

    return(
        <div>
            <h1>AlcheConnect Platform</h1>


            {
                isLoggedIn ?(
                    <h2>Welcome back to our Platform</h2>
                ) : (
                    <h2>Please log in to continue</h2>
                )
            }
        </div>
    );
}
export default LogApp;

// 1. ternary operator

function IfLogApp(){
    const isLoggedIn = true

    return(
        <div>
            <h1>Welcome to AlcheConnect Platform</h1>

            if (isLoggedIn){
                return(
                    <h2>Welcome back to our Platform</h2>
                )
            }else{
                return(
                    <h2>Please log in to continue</h2>
                )
            }
        </div>
    );
}
export default IfLogApp;