import React from 'react'

const About = () => {
  return (
 
    <section class="py-18 relative">
        <div class="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto bg-gray-100">
          
            <div class="w-full justify-start items-center gap-8 grid lg:grid-cols-2 grid-cols-1">
                <div class="w-full flex-col justify-start lg:items-start items-center gap-10 inline-flex">
                    <div class="w-full flex-col justify-start lg:items-start items-center gap-4 flex">
                        <h2 class="text-gray-900 text-4xl font-bold font-manrope leading-normal lg:text-start text-center">Building Stronger Communities through Collaboration and Empowerment</h2>
                        <p class="text-gray-500 text-base font-normal leading-relaxed lg:text-start text-center">Through collaborationperse perspectives and strengths are leveraged to create inclusive environments where everyone has the opportunity to thrive. This approach not only fosters personal growth and achievement but also strengthens the fabric of society.</p>
                    </div>
                    <button class="sm:w-fit w-full px-3.5 py-2 bg-indigo-600 hover:bg-indigo-800 transition-all duration-700 ease-in-out rounded-lg shadow-[0px_1px_2px_0px_rgba(16,_24,_40,_0.05)] justify-center items-center flex cursor-pointer">
                        <span class="px-1.5 text-white text-sm font-medium leading-6">Get Started</span>
                    </button>
                </div>
                <img class="lg:mx-0 mx-auto h-full rounded-3xl object-cover" src="https://pagedone.io/asset/uploads/1717751272.png" alt="about Us image" />
            </div>
        </div>
    </section>
  )
}

export default About



//    {/* <!-- Delivery Details form --> */}
        // <section class="w-full h-max rounded-md py-8 px-8 xl:px-12"  action=""
        //     onSubmit={handleSubmit(handleLogin)}>
        //     <form>
        //         <fieldset>
        //             <legend class="text-xl text-slate-900 font-semibold mb-6">Delivery Details
        //             </legend>
        //             <div class="grid lg:grid-cols-2 gap-6">
        //                 <div>
        //                     <label for="addressLine"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">addressLine
        //                         </label>
        //                     <input type="text" id="addressLine" name="addressLine" placeholder="John" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 <div>
        //                     <label for="city"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">city
        //                         </label>
        //                     <input type="text" id="city" name="city" placeholder="Doe" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 <div>
        //                     <label for="contactNo"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">contactNo</label>
        //                     <input type="contactNo" id="contactNo" name="contactNo" placeholder="john@readymadeui.com" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 <div>
        //                     <label for="mobile"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">Mobile
        //                         Number</label>
        //                     <input type="tel" id="mobile" name="mobile" placeholder="123-456-7890" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 <div>
        //                     <label for="landmark"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">landmark
        //                         </label>
        //                     <input type="text" id="landmark" name="landmark" placeholder="123 Main Street" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 <div>
        //                     <label for="pincode"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">pincode</label>
        //                     <input type="text" id="pincode" name="pincode" placeholder="New York" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 <div>
        //                     <label for="state"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">state</label>
        //                     <input type="text" id="state" name="state" placeholder="NY" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div>
        //                 {/* <div>
        //                     <label for="postal-code"
        //                         class="mb-2 text-slate-900 font-medium text-sm inline-block">Postal
        //                         code</label>
        //                     <input type="text" id="postal-code" name="postal-code" placeholder="10001" required
        //                         class="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
        //                 </div> */}
        //             </div>
        //         </fieldset>

        //         {/* <!-- Payment methods --> */}
        //         <fieldset class="mt-12">
        //             <legend class="text-xl text-slate-900 font-semibold mb-6">Payment method</legend>
        //             <div class="grid gap-4 lg:grid-cols-2">
        //                 <div
        //                     class="bg-gray-100 p-4 rounded-md border border-slate-300 max-w-sm">
        //                     <div>
        //                         <div class="flex items-center">
        //                             <input type="radio" name="method" id="card"
        //                                 class="w-[18px] h-[18px] appearance-none rounded-full border border-slate-400 bg-white focus:outline-blue-500 checked:ring-2 checked:ring-inset checked:ring-white checked:bg-blue-600"
        //                                 checked />
        //                             <label for="card" class="ml-4 flex gap-2 cursor-pointer">
        //                                 <img src="https://readymadeui.com/images/visa.webp" class="w-12" alt="visa" />
        //                                 <img src="https://readymadeui.com/images/american-express.webp" class="w-12"
        //                                     alt="american-express" />
        //                                 <img src="https://readymadeui.com/images/master.webp" class="w-12"
        //                                     alt="master" />
        //                             </label>
        //                         </div>
        //                     </div>
        //                     <p class="mt-4 text-sm text-slate-500 font-medium">Pay with your debit or credit card</p>
        //                 </div>

        //                 <div
        //                     class="bg-gray-100 p-4 rounded-md border border-slate-300 max-w-sm">
        //                     <div>
        //                         <div class="flex items-center">
        //                             <input type="radio" name="method" id="paypal"
        //                                 class="w-[18px] h-[18px] appearance-none rounded-full border border-slate-400 bg-white focus:outline-blue-500 checked:ring-2 checked:ring-inset checked:ring-white checked:bg-blue-600" />
        //                             <label for="paypal" class="ml-4 flex gap-2 cursor-pointer">
        //                                 <img src="https://readymadeui.com/images/paypal.webp" class="w-20"
        //                                     alt="paypalCard" />
        //                             </label>
        //                         </div>
        //                     </div>
        //                     <p class="mt-4 text-sm text-slate-500 font-medium">Pay with your paypal account</p>
        //                 </div>
        //             </div>
        //         </fieldset>

        //         {/* <!-- billing address checkbox --> */}
        //         <label class="inline-flex items-center group has-[input:checked]:text-slate-900 mt-6">
        //             <input id="billing-address" name="billing-address" type="checkbox" required class="sr-only"
        //                 checked />
        //             {/* <!-- Custom box --> */}
        //             <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded outline-1 outline-slate-300 bg-white group-has-[input:checked]:bg-blue-600 group-has-[input:checked]:outline-blue-600 group-focus-within:outline-2 group-focus-within:outline-blue-600" aria-hidden="true">
        //                 {/* <!-- Checkmark --> */}
        //                 <svg class="size-3 text-white opacity-0 group-has-[input:checked]:opacity-100"
        //                     viewBox="0 0 12 10" fill="none" stroke="currentColor" stroke-width="2">
        //                     <path d="M1 5l3 3 7-7" />
        //                 </svg>
        //             </span>
        //             <span class="ml-3 text-sm text-slate-700">
        //                 Billing address is the same as shipping address
        //             </span>
        //         </label>

        //         <div class="mt-8">
                  
        //                {/* {cart && cart.cartItems.map((item)=>{
        //                     <button type="submit"
        //                 class="w-full px-3.5 py-2 text-white text-sm font-semibold rounded-md cursor-pointer bg-blue-600 hover:bg-blue-700 border border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Pay
        //                 {item.finalPrice}</button>
        //                })
        //           } */}
        //            <button type="submit"
        //                 class="w-full px-3.5 py-2 text-white text-sm font-semibold rounded-md cursor-pointer bg-blue-600 hover:bg-blue-700 border border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Pay
        //                 40000</button>
                  
        //         </div>

        //     </form>
        // </section>
