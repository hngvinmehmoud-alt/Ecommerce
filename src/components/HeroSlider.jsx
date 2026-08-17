

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Link } from 'react-router-dom';



function HeroSlider(){
    return(
    <>
        <div className="hero">
            <div className="container">
                <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
                   <SwiperSlide>
                      <div className="content">
                          <h4>Introducing the new</h4>
                          <h3>Microsoft xbox<br/> 360 controller</h3>
                          <p> Wibdows xp/10/8/7 ps3 ,tv box</p>
                          <Link to='/' className='btn'>shop now</Link>
                      </div>
                      <img src="/src/img/banner_Hero1.jpg" />
                   </SwiperSlide>
                    <SwiperSlide>
                      <div className="content">
                          <h4>Introducing the new</h4>
                          <h3>Microsoft xbox<br/> 360 controller</h3>
                          <p> Wibdows xp/10/8/7 ps3 ,tv box</p>
                          <Link to='/' className='btn'>shop now</Link>
                      </div>
                      <img src="/src/img/banner_Hero2.jpg" />
                   </SwiperSlide>
                    <SwiperSlide>
                      <div className="content">
                          <h4>Introducing the new</h4>
                          <h3>Microsoft xbox<br/> 360 controller</h3>
                          <p> Wibdows xp/10/8/7 ps3 ,tv box</p>
                          <Link to='/' className='btn'>shop now</Link>
                      </div>
                      <img src="/src/img/banner_Hero3.jpg" />
                   </SwiperSlide>
                   
                </Swiper>

            </div>
        </div>
        
    </>
    
    )
}
export default HeroSlider;