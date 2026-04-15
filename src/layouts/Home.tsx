
import mainImage from '../assets/hero.png'

const Home = () =>{

  return(

         <div className='home'> 
               <h2> 컴푸터 기기 셔핑몰  </h2> 
            <section>
                <h3>최신 컴퓨터 기기와 액세사리를 만나보세요</h3>
                <img src={mainImage} alt='메인이미지'/>
            </section>
         </div>
  )
}

export default Home