"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { fetchuser, fetchpayments, initiate } from '@/actions/useractions'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify'
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {

    const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" })
    const [currentUser, setcurrentUser] = useState(null)
    const [payments, setPayments] = useState()
    const SearchParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if (SearchParams.get("paymentdone") == "true") {
            toast('🦄 Payment done successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
        router.push(`/${username}`)
    }, ["paymentdone"])

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
        let u = await fetchuser(username)
        setcurrentUser(u)
        let dbpayments = await fetchpayments(username)
        setPayments(dbpayments)
    }

    const pay = async (amount) => {

        if (!currentUser?.razorpayid || !currentUser?.razorpaysecret) {
            toast(`🦄 User Has'nt Added Chai Credentials!!`, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
            return;
        }

        let a = await initiate(amount, username, paymentform)
        let orderId = a.id;

        var options = {
            "key": currentUser.razorpayid,
            "amount": amount,
            "currency": "INR",
            "name": "Get Me A Chai",
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId,
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": {
                "name": "Gaurav Kumar",
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210"
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }

        var rzp1 = new Razorpay(options);
        rzp1.open();
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />

            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            {/* COVER + PROFILE PIC */}
            <div className='cover bg-red-50 relative w-full'>
                <img className='object-cover w-full h-[200px] md:h-[350px]' src={currentUser?.coverpic} alt="" />
                {/* right-[46.4%] preserved on desktop, centered on mobile */}
                <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[46.4%] border-2 border-white rounded-full overflow-hidden size-28">
                    <img className='rounded-full object-cover size-28' width={112} height={112} src={currentUser?.profilepic} alt="" />
                </div>
            </div>

            {/* INFO SECTION */}
            <div className="info flex flex-col justify-center items-center my-16 mb-32 gap-2 px-4">

                <div className='font-bold text-lg my-5'>
                    @{username}
                </div>
                <div className='text-slate-400 text-sm md:text-base text-center'>
                    Lets Help {username} get a Chai.
                </div>
                <div className='text-slate-400 text-sm md:text-base text-center'>
                    {payments?.length} Payments . ₹{payments?.reduce((a, b) => a + b.amount / 100, 0)} raised
                </div>

                {/* PAYMENT SECTION — stacks on mobile, side by side on desktop */}
                <div className="payment flex flex-col md:flex-row gap-4 md:gap-3 w-full md:w-[80%] mt-4">

                    {/* SUPPORTERS */}
                    <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg p-5 md:p-10">
                        <h2 className='text-lg font-bold my-5'>Supporters</h2>
                        <ul className='mx-2 md:mx-5'>
                            {payments?.length == 0 && <li>No supporters yet. Be the first one to support!</li>}
                            {payments?.map((p, i) => {
                                return <li key={i} className='flex gap-2 my-4 items-center'>
                                    <img className='rounded-full flex-shrink-0' width={40} src="avatar.png" alt="" />
                                    <span className='text-sm md:text-base'>
                                        {p.name} donated <span className='font-bold'>₹{p.amount / 100}</span> with a message. "{p.message || "No message"}"
                                    </span>
                                </li>
                            })}
                        </ul>
                    </div>

                    {/* MAKE PAYMENT */}
                    <div className="makePayment w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-5 md:p-10">

                        <h2 className='text-lg font-bold my-5'>Make a Payment</h2>
                        <div className="flex gap-2 flex-col">

                            <input onChange={handleChange} value={paymentform.name} name='name' className='w-full p-3 rounded-lg bg-slate-800 text-sm md:text-base' type="text" placeholder='Enter Name' />
                            <input onChange={handleChange} value={paymentform.message} name='message' className='w-full p-3 rounded-lg bg-slate-800 text-sm md:text-base' type="text" placeholder='Enter Message' />
                            <input onChange={handleChange} value={paymentform.amount} name='amount' className='w-full p-3 rounded-lg bg-slate-800 text-sm md:text-base' type="text" placeholder='Enter Amount' />

                            <button
                                onClick={() => { pay(Number.parseInt(paymentform.amount) * 100) }}
                                type="button"
                                className="w-full rounded-lg text-white bg-gradient-to-br from-purple-900 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium text-sm px-4 py-2.5 text-center leading-5 disabled:from-slate-900"
                                disabled={paymentform.name?.length < 3 || paymentform.message?.length < 5 || paymentform.amount?.length < 1}
                            >
                                Pay
                            </button>
                        </div>

                        {/* QUICK PAY BUTTONS */}
                        <div className='flex flex-wrap gap-2 mt-5'>
                            <button className='bg-slate-800 p-3 rounded-lg text-sm flex-1' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 5} onClick={() => pay(1000)}>Pay ₹10</button>
                            <button className='bg-slate-800 p-3 rounded-lg text-sm flex-1' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 5} onClick={() => pay(2000)}>Pay ₹20</button>
                            <button className='bg-slate-800 p-3 rounded-lg text-sm flex-1' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 5} onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage