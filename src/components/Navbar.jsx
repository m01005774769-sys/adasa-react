
import { NavLink } from 'react-router-dom'
import imag from '../assets/logo-GdqARQRt.png'
import style from '../styling/navbar.module.css'

export default function Navbar() {
  return (
    <div>
<nav className={`navbar navbar-expand-lg ${style.nav}`}>
  <div className="container">
    <div className='d-flex'>
      <div className='mt-2 mx-2'>
        <img src={imag} className="width"/>
      </div>
      <div>
        <h5 className='text-white'>عدسة</h5>
        <p className={style.p}>عالم التصوير الفوتوجرافي</p>
      </div>
    </div>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className={style.div} id="navbarSupportedContent">
      <ul className="navbar-nav p-0 m-0">
        <li className="nav-item">
          <NavLink className={`nav-link ${style.text}`} aria-current="page" to="/home">الرئيسية</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={`nav-link ${style.text}`} aria-current="page" to='/about'> المدونة</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={`nav-link ${style.text}`} aria-current="page" to='/us'> من نحن</NavLink>
        </li>
      </ul>
    </div>
    <button className={style.btn}>أبدا القراءة</button>
  </div>
</nav>

    </div>
  )
}
