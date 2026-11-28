import style from '../styling/singleproduct.module.css'
import { Link } from 'react-router-dom'


export default function SingleProduct({post}) {
    const{id,image,category,readTime,date,title,excerpt} = post
  return (
    <>
    <div className="col-md-4">
    <Link to={`/SingleProductDetails/ ${id}`} className='text-decoration-none'>
        
            <div className={`border rounded-4 overflow-hidden position-relative ${style.div}`}>
                <img src={image} className="w-100"/>
                <span className={` position-absolute ${style.span}` }>{category}</span>
                <div className={`container mt-3 d-flex  align-items-center ${style.text}`}>
                    <i className="fa-regular fa-clock"></i>
                    <p className='mt-3 me-2'>{readTime}</p>
                    <span className='me-2 fw-bold'>*</span>
                    <p className='mt-3 me-2'>{date}</p>
                </div>
                <h2 className='text-white fs-5 px-3'>{title}</h2>
                <p className={`px-3  ${style.text}`}>{excerpt}</p>
                <div className={style.hr}></div>
                <div className='d-flex'>
                    <div className={style.img}>
                    <img src={post.author.avatar} className="w-100"/>
                    </div>
                    <div>
                        <p className={`pt-3 text-white ${style.text}`}>{post.author.name}</p>
                        <p className={style.text}>{post.author.role}</p>
                    </div>
                </div>
               
            </div>
        
       </Link>
       </div>
    </>
       
  )
}
