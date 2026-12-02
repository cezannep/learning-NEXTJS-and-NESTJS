"use client"
const error = ({error,reset}:{error:Error; reset:()=>void;}) => {
  return (
    <div>
        <button className="p-2 " onClick={()=>reset()}>RETRY</button>{error.message}</div>
  )
}

export default error