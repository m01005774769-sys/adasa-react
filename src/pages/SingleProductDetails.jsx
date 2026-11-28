
import { useParams } from 'react-router-dom'
import data from '../data/posts.json'
import style from '../styling/singleproduct.module.css'

export default function SingleProductDetails() {
    const{id} = useParams()
    const selectedPost = data.posts.find((post)=>post.id ===Number(id) )
    const{image,category,readTime,date,title,excerpt} = selectedPost
    if(!selectedPost)
      return('Page Not Found')

  return (
<div className='d-flex justify-content-center align-items-center mt-5 '>
    
                <div className={`border rounded-4 overflow-hidden position-relative w-25 ${style.div}`}>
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
                        <img src={selectedPost.author.avatar} className="w-100"/>
                        </div>
                        <div>
                            <p className={`pt-3 text-white ${style.text}`}>{selectedPost.author.name}</p>
                            <p className={style.text}>{selectedPost.author.role}</p>
                        </div>
                    </div>
                   
                </div>
</div>
  )
}
