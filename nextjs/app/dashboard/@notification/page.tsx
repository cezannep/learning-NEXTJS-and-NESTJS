import React from 'react'

const page = async () => {
    console.log("loading completed")
    await new Promise((resolve) => {
        setTimeout(() => {
            resolve("the time is delayed")
        }, 1000);
    })

    return (
        <div>Notifications</div>
    )
}

export default page