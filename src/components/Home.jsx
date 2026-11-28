
import style from '../styling/home.module.css'
import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <div>
       <div className='container m-auto mt-5 text-center'>
        <h1 className='text-white text-center fw-bold'>اكتشف <span className={style.span}> فن </span>التصوير الفوتوجرافي</h1>
        <p className={`text-center ${style.p}`}>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <Link to='/about'>
        <button className={style.btn}>استكشف المقالات</button>
        </Link>
        <Link to='/us'>
        <button className={style.btn2}> أعرف المزيد</button>
        </Link>

       </div>
    </div>
  )
}
