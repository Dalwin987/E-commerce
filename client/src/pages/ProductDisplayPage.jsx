import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import SummaryApi from '../common/SummaryApi'
import Axios from '../utils/Axios'
import AxiosToastError from '../utils/AxiosToastError'
import { FaAngleRight,FaAngleLeft } from "react-icons/fa6";
import { DisplayPriceInRupees } from '../utils/DisplayPriceInRupees'
import Divider from '../components/Divider'
import image1 from '../assets/minute_delivery.png'
import image2 from '../assets/Best_Prices_Offers.png'
import image3 from '../assets/Wide_Assortment.png'
import { pricewithDiscount } from '../utils/PriceWithDiscount'
import AddToCartButton from '../components/AddToCartButton'

const ProductDisplayPage = () => {
  const params = useParams()
  let productId = params?.product?.split("-")?.slice(-1)[0]
  const [data,setData] = useState({
    name : "",
    image : []
  })
  const [image,setImage] = useState(0)
  const [loading,setLoading] = useState(false)
  const imageContainer = useRef(null)

  const fetchProductDetails = async()=>{
    try {
        const response = await Axios({
          ...SummaryApi.getProductDetails,
          data : {
            productId : productId 
          }
        })

        const { data : responseData } = response

        if(responseData.success){
          setData(responseData.data)
        }
    } catch (error) {
      AxiosToastError(error)
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    fetchProductDetails()
  },[params])
  
  const handleScrollRight = () => {
    if (imageContainer.current) {
      const container = imageContainer.current
      const scrollAmount = 120
      container.scrollLeft += scrollAmount
      
      // Optional: Add smooth scrolling
      container.style.scrollBehavior = 'smooth'
      setTimeout(() => {
        container.style.scrollBehavior = 'auto'
      }, 300)
    }
  }

  const handleScrollLeft = () => {
    if (imageContainer.current) {
      const container = imageContainer.current
      const scrollAmount = 120
      container.scrollLeft -= scrollAmount
      
      // Optional: Add smooth scrolling
      container.style.scrollBehavior = 'smooth'
      setTimeout(() => {
        container.style.scrollBehavior = 'auto'
      }, 300)
    }
  }
  
  console.log("product data",data)
  
  return (
    <section className='container mx-auto p-4 grid lg:grid-cols-2 '>
        <div className=''>
            <div className='bg-white lg:min-h-[65vh] lg:max-h-[65vh] rounded min-h-56 max-h-56 h-full w-full'>
                <img
                    src={data.image[image]}
                    className='w-full h-full object-scale-down'
                    alt="product"
                /> 
            </div>
            <div className='flex items-center justify-center gap-3 my-2'>
              {
                data.image.map((img,index)=>{
                  return(
                    <div key={img+index+"point"} className={`bg-slate-200 w-3 h-3 lg:w-5 lg:h-5 rounded-full cursor-pointer ${index === image && "bg-slate-300"}`} onClick={() => setImage(index)}></div>
                  )
                })
              }
            </div>
            <div className='grid relative'>
                <div 
                  ref={imageContainer} 
                  className='flex gap-4 z-10 relative w-full overflow-x-auto scrollbar-none pb-2'
                  style={{ 
                    scrollBehavior: 'smooth',
                    overflowX: 'auto',
                    scrollbarWidth: 'thin'
                  }}
                >
                  {
                    data.image.map((img,index)=>{
                      return(
                        <div 
                          className='w-20 h-20 min-h-20 min-w-20 cursor-pointer shadow-md hover:shadow-lg transition-shadow rounded-md overflow-hidden' 
                          key={img+index}
                        >
                          <img
                              src={img}
                              alt='min-product'
                              onClick={()=>setImage(index)}
                              className='w-full h-full object-scale-down hover:scale-105 transition-transform' 
                          />
                        </div>
                      )
                    })
                  }
                </div>
                
                {/* Scroll buttons - only show if there are enough images */}
                {data.image.length > 4 && (
                  <div className='w-full -ml-3 h-full hidden lg:flex justify-between absolute items-center pointer-events-none'>
                    <button 
                      onClick={handleScrollLeft} 
                      className='z-10 bg-white relative p-1 rounded-full shadow-lg pointer-events-auto hover:bg-gray-100 transition-all hover:scale-110'
                      aria-label="Scroll left"
                    >
                      <FaAngleLeft/>
                    </button>
                    <button 
                      onClick={handleScrollRight} 
                      className='z-10 bg-white relative p-1 rounded-full shadow-lg pointer-events-auto hover:bg-gray-100 transition-all hover:scale-110'
                      aria-label="Scroll right"
                    >
                      <FaAngleRight/>  
                    </button>
                  </div>
                )}
            </div>
            <div>
            </div>

           {/* <div className='my-4 hidden lg:grid gap-3 '>
                <div>
                    <p className='font-semibold'>Description</p>
                    <p className='text-base'>{data.description}</p>
                </div>
            </div>*/}
        </div>

        <div className='p-4 lg:pl-7 text-base lg:text-lg'>
            <p className='bg-green-300 w-fit px-2 rounded-full'>10 Min</p>
            <h2 className='text-lg font-semibold lg:text-3xl'>{data.name}</h2>  
            <Divider/>
            <div>
              <p className=''>Price</p> 
              <div className='flex items-center gap-2 lg:gap-4'>
                <div className='border border-green-600 px-4 py-2 rounded bg-green-50 w-fit'>
                    <p className='font-semibold text-lg lg:text-xl'>{DisplayPriceInRupees(pricewithDiscount(data.price,data.discount))}</p>
                </div>
                {
                  data.discount && (
                    <p className='line-through'>{DisplayPriceInRupees(data.price)}</p>
                  )
                }
                {
                  data.discount && (
                    <p className="font-bold text-green-600 lg:text-2xl">{data.discount}% <span className='text-base text-neutral-500'>Discount</span></p>
                  )
                }
              </div>
            </div> 
              
            {
              data.stock === 0 ? (
                <p className='text-lg text-red-500 my-2'>Out of Stock</p>
              ) 
              : (
                <div className='my-4'>
                  <AddToCartButton data={data}/>
                </div>
              )
            }
           
            <h2 className='font-semibold'>Why shop from binkeyit? </h2>
            <div>
                  <div className='flex items-center gap-4 my-4'>
                      <img
                        src={image1}
                        alt='superfast delivery'
                        className='w-20 h-20'
                      />
                      <div className='text-sm'>
                        <div className='font-semibold'>Superfast Delivery</div>
                        <p>Get your order delivered to your doorstep at the earliest from dark stores near you.</p>
                      </div>
                  </div>
                  <div className='flex items-center gap-4 my-4'>
                      <img
                        src={image2}
                        alt='Best prices offers'
                        className='w-20 h-20'
                      />
                      <div className='text-sm'>
                        <div className='font-semibold'>Best Prices & Offers</div>
                        <p>Best price destination with offers directly from the manufacturers.</p>
                      </div>
                  </div>
                  <div className='flex items-center gap-4 my-4'>
                      <img
                        src={image3}
                        alt='Wide Assortment'
                        className='w-20 h-20'
                      />
                      <div className='text-sm'>
                        <div className='font-semibold'>Wide Assortment</div>
                        <p>Choose from 5000+ products across food personal care, household & other categories.</p>
                      </div>
                  </div>
            </div>

            <div className='my-4 grid gap-3'>
                <p className='font-semibold'>Description</p>
                <p className='text-base'>{data.description}</p>
            </div>
        </div>
    </section>
  )
}

export default ProductDisplayPage