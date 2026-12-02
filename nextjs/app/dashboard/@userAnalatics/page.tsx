import React from 'react'

const page = async () => {
  console.log("loading completed")
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve("the time is delayed")
    }, 2000);
  })
  return (
    <div>User analatics</div>
  )
}

export default page