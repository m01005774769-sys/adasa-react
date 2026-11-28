import React from 'react'
import Navbar from '../components/Navbar'
import style from '../styling/pagenot.module.css'
import { Link } from 'react-router-dom'

export default function PageNotFound() {
  return (
    <div>
        <div className="d-flex flex-column w-100 vh-100 bg-secondry-subtle align-items-center mt-5 ">
            <h1 className={style.h}>404</h1>
            <i className={`fa-regular fa-face-frown ${style.icon}`}></i>
            <h2 className='text-white mt-3'>عفواً! الصفحة غير موجودة</h2>
            <p className={style.p}>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك<br/> إلى المسار الصحيح.</p>
            <div className='d-flex'>
              <Link to='/home'>
            <button className={style.btn}> <i class="fa-regular fa-house ms-2"></i>الذهاب للرئيسية</button>
            </Link>
            <Link to='/about'>
            <button className={style.btn2}><i class="fa-solid fa-file-circle-check ms-2"></i> تصفح المقالات</button>
            </Link>
            </div>
            </div>
    </div>
  )
}
