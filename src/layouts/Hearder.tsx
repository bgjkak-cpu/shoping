import { NavLink } from "react-router-dom"

const Hearder = () => {

        return(
            <header className="header">
              <nav>
                 <NavLink to='/'>Home</NavLink>
                 <NavLink to='/products'>상품목록 </NavLink>
                 <NavLink to='/products/add'>상품등록 </NavLink>
                 <NavLink to='/signin'>로그인 </NavLink>
              </nav>
           </header>

        )
}

export default Hearder