'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/autoplay'
import 'swiper/css';
import slider1 from '../../assets/images/slider-image-1.jpeg'
import slider2 from '../../assets/images/slider-image-2.jpeg'
import slider3 from '../../assets/images/slider-image-3.jpeg'
import blog1 from '../../assets/images/blog-img-1.jpeg'
import blog2 from '../../assets/images/blog-img-2.jpeg'
import Image from 'next/image';

export default function MainSlider() {
    return (
        <div className='hidden lg:flex'>
            <div className="w-3/4">

                <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
            
                    autoplay={{ delay: 3000 }}
                >
                    <SwiperSlide>

                        <Image src={slider1} alt='slider1' className='h-[400px] object-cover'/>
                    </SwiperSlide>  <SwiperSlide>

                        <Image src={slider2} alt='slider2' className='h-[400px] object-cover'/>
                    </SwiperSlide>  <SwiperSlide>

                        <Image src={slider3} alt='slider3' className='h-[400px] object-cover'/>
                    </SwiperSlide>

                </Swiper></div>
            <div className='w-1/4 '>
                <Image src={blog1} alt='blog1' />
                <Image src={blog2} alt='blog2' />

            </div>

        </div>

    )
}
