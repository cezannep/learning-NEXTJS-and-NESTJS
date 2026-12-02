import React from 'react'

const page = async () => {
  console.log("loading completed")
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve("the time is delayed")
    }, 3000);
  })
  return (
    <div>Revenue</div>
  )
}

export default page