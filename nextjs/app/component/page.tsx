import React from 'react'

const Card = (
    {
        children,
    }: {
        children: React.ReactNode;
    }
) => {
    return (
        <div className='border-2 p-10 bg-blue-400'>{children}</div>
    )
}

export default Card