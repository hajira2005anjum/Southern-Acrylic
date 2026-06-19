import './App.css'
import logo from './assets/logo.jpeg'

import product1 from './assets/product 1.jpg'
import product2 from './assets/product 2.jpg'
import product3 from './assets/product 3.png'
import product4 from './assets/product 4.jpg'
import product5 from './assets/product 5.jpg'
import product6 from './assets/product 6.jpg'

const App = () => {
  return (
    <>

    <div>
      <h2>WELCOME TO SOUTHERN ACRYLIC </h2>
      </div>
  
    <div className='home'>
      <div className='logo-bg' style={{ backgroundImage: `url(${logo})` }} />
      <h3>Home</h3>
      <p> Southern Acrylic is a trusted provider of high-quality acrylic products and custom fabrication 
        services. We specialize in precision laser cutting, custom displays, signboards, and bespoke 
        acrylic solutions. Backed by skilled craftsmanship and a commitment to excellence, we deliver durable, innovative, and visually striking products tailored to your requirements. 
         From concept to completion, we bring your ideas to life with precision and professionalism.
      </p> 
    </div>

    <div className='products'>
      <h3>Products</h3>
      <p>Our product range includes a variety of acrylic items such as custom displays, signboards,
        stationary products,storage solutions, and more. We offer a wide selection of thicknesses, 
        and quality materials to meet your requirements. Whether you require a single custom piece 
        or bulk orders, we have the expertise and resources to deliver exceptional results.
        </p>

      <div className='product-catalog'>
        {[product1, product2, product3, product4, product5, product6].map((src, idx) => (
          <div className='product-card' key={idx}>
            <img src={src} alt={`Product ${idx + 1}`} />
          </div>
        ))}
      </div>
    </div>

    <div className='about us'>
      <h3>About Us</h3>
      <p>
        Southern Acrylic is a family-owned business with a passion for delivering high-quality acrylic products <br></br>
        and custom fabrication services.With 12 years of experience in the industry.
      </p>
    </div>

<div className='contact'>

      <h3>Contact Us</h3>
      📍 behind masjid-e-Ala main road,Kurubpet,Mulbagal-563131,Kolar Dist karnataka. <br>
      </br>
      📞-8904422210 <br>
      </br>
        -9448663915 <br>
      </br>
      📧 southernplastics1963@gmail.com
      </div>
<br></br>
      <div>
        <navbar>© 2014 Copyright - Southern Plastics - All Rights Reserved</navbar>
      </div>


    </>
    
  )
}

export default App
