import { NavLink, Outlet } from "react-router";

export default function NavBar({user, isLoggedIn, logout}) {

  function handleClick(){
    logout()
  }
  return (
    <div>
      <nav>
        {isLoggedIn && 
        <>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/login" onClick={handleClick}>Logout</NavLink>
        </>
        }
        
        {!isLoggedIn && 
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        }
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
