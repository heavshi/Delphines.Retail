import React from 'react'
import { Form } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      <section class="row bg-danger-subtle">
      {/* <!-- child 1  -->  */}
              <div class="col-md-4">
                <h2 class="text-dark">About Us</h2>
                <p class="text-dark">We are a dedicated company,having a 5 star review on our products.We ensure the customer is always statisfied with their purchase. </p>
                <p class="text-dark">we also deliver countrywide and all our products have a warranty of not less than 6 months.</p>
              </div>

              {/* child 2  */}
              <div class="col-md-4">
                <h2 class="text-dark">contact Us</h2>
                    <input type="email" placeholder='Enter your email' className='form-control' />
                    <br/>
                    <textarea placeholder="leave a comment" class="form-control" id=""></textarea>
                    <br/>
                    <input type="submit" value="send a messesage" class="btn btn-primary"/>
                
                </div>

               {/* child 3  */}
                <div class="col-md-4">
                    <h2 class="text-dark">Stay Connected</h2>
                    <a href="https://facebook.com"> 
                        <img src="fb.png" alt="" /> 
                    </a>
                    <a href="https://instagram.com">
                        <img src="in.png" alt="" /> 
                    </a>
                    <a href="https://x.com">
                       <img src="x.png" alt="" /> 
                    </a>
                    <p>Stay connected with us and see what's happening by following our social media accounts indicated above</p>
               </div>

        </section>
    </div>
    
  )
}

export default Footer
