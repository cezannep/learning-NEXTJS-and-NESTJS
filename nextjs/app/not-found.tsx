'use client'
import { useRouter } from "next/navigation"; 


const NotFound = () => {
  const router = useRouter();
  function handleBack(){
    router.back();
  }
  return (
    <div>
        <p>this page is not found please return tot he home page</p>
        <p>this page is not found please return tot he home page</p>
      <button onClick={handleBack}>click here to go back</button>

    </div>
  )
}

export default NotFound