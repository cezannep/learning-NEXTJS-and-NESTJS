"use client"
import { useRouter } from 'next/navigation'

const page = async (
  { params }:
    { params: Promise<{ productId: string }> }
) => {
  const router = useRouter()
  function handleback() {
    router.back();
  }
  const { productId } = await params;
  return (
    <div onClick={handleback}>`Product ${productId} page` </div>
  )
}

export default page