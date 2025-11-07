import styleNav from "./Navbar.module.css"

const Navbar = () => {
  return (
    <div>
      <div className={styleNav.nav}>
        <div className={styleNav.leftNav}>
            <ul className={styleNav.list}>
                <li>MEN</li>
                <li>WOMEN</li>
                <li>KIDS</li>
                <li>HOME</li>
                <li>BEAUTY</li>
                <li>GENZ</li>
                <li className={styleNav.studioItem}>STUDIO <span className={styleNav.newTag}>NEW</span></li>
            </ul>
        </div>
        <div className={styleNav.rightNav}>
            <input id={styleNav.input} type="text" placeholder="Search for products, brands and more"/>
        </div>
      </div>
    </div>
  )
}

export default Navbar
