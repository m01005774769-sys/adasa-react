import { useState } from 'react'
import data from '../data/posts.json'
import style from '../styling/about.module.css'
import SingleProduct from '../pages/SingleProduct'

export default function About() {
const [categry,setcategry] = useState('All')
const filterCategry = data.posts.filter((post)=>{
return categry === "All" || post.category === categry
})
const [sort,setsort] = useState(1)
const posts = 6
const currrentPosts = filterCategry.slice(((sort-1)*posts),(sort*posts))

const[val,setval] = useState('')
function getdata(e){
  setval(e.target.value)
}
const search = filterCategry.filter((post)=>( post.title||post.excerpt).toLowerCase().includes((val).toLowerCase() ) )
  return (
    <div className='container'>
     <h1 className='text-center fw-bold text-white mt-5'>استكشف<span className={style.span}> مقالاتنا</span></h1>
     <p className={style.p}>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
     <div className='d-flex'>
       <div className='position-relative'>
      <input className={style.input} onChange={getdata} placeholder='ابحث في المقالات...'/>
      <i className={`fa-solid fa-magnifying-glass  ${style.searchIcon} `}></i>
     </div>
     <div className='mt-5'>
        <button className='btn btn-danger me-2' onClick={()=> setcategry('All')} >جميع المقالات</button>
        <button className='btn btn-danger me-2' onClick={()=> setcategry('إضاءة')}> أضاءة</button>
        <button className='btn btn-danger me-2' onClick={()=> setcategry('بورتريه')}> بورترية</button>
        <button className='btn btn-danger me-2' onClick={()=> setcategry('مناظر طبيعية')}> مناظر طبيعية</button>
        <button className='btn btn-danger me-2' onClick={()=> setcategry('تقنيات')}>  تقنيات</button>
        <button className='btn btn-danger me-2' onClick={()=> setcategry('معدات')}>  معدات</button>
      </div>
    </div>
    <hr></hr>
    
      <div className="container">
       <div className="row g-3">
        {val === "" ? currrentPosts.map((post)=> <SingleProduct key={post.id} post={post}></SingleProduct>) :search.map((post)=> <SingleProduct key={post.id} post={post}></SingleProduct>)} 
         
        </div>
    </div>
    { categry === 'All' && (
       <div className='d-flex justify-content-center gap-3'>
      <button className={style.btn} onClick={()=>setsort(1)}>1</button>
      <button className={style.btn} onClick={()=>setsort(2)}>2</button>
      <button className={style.btn} onClick={()=>setsort(3)}>3</button>
      <button className={style.btn} onClick={()=>setsort(4)}>4</button>
      <button className={style.btn} onClick={()=>setsort(5)}>5</button>
    </div>
   
    )}
    </div>
  )
}
