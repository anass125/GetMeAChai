import PaymentPage from '@/components/PaymentPage';
import React from 'react'
import { notFound } from "next/navigation"
import connectDB from '@/db/connectDB';
import User from '@/models/User';

const Username = async ({ params }) => {
  const { username } = await params;

  //if the username is not found in database, show 404 page
  const checkUser = async () => {
    await connectDB()
    let u = await User.findOne({ username: username })
    if (!u) {
      return notFound()
    }
  }
  await checkUser()

  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default Username




export async function generateMetadata({ params }) {
  const { username } = await params;
  // let title = username
  return {
    // title: `Support ${title} - Get Me A Chai`,
    title: `Support ${username} - Get Me A Chai`,
  }
}