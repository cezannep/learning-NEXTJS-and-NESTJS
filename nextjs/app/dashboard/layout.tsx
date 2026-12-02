import React from 'react'
import Card from '../component/page';

const layout = (
    {
        // children,
        notification,
        revenueMetrics,
        userAnalatics,


    }:
        {
            // children: React.ReactNode;
            notification: React.ReactNode
            revenueMetrics: React.ReactNode
            userAnalatics: React.ReactNode

        }
) => {
    return (
        <div className='w-screen h-screen flex items-center justify-center gap-5'>
            {/* <Card>{children}</Card> */}
            <Card>{notification}</Card>
            <Card>{revenueMetrics}</Card>
            <Card>{userAnalatics}</Card>
        </div>
    )
}

export default layout