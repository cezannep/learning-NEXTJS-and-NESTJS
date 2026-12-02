import { Suspense } from "react";
export const instant = false
function randoms(num: number) {
    return Math.floor(Math.random() * num);
}
const page = async (
    { params }:
        {
            params: Promise<{
                productId: string;
                reviewId: string
            }>

        }) => {

    await new Promise((resolve) => {
        setTimeout(() => {
            resolve("the time is delayed")
        }, 2000);
    })

    const num = randoms(2)

    if (num === 1) throw new Error("unexpected error had pt happened")

    return (
        <Suspense fallback={<p> the data is loading</p>}>
            <ProductReview params={params} />
        </Suspense>
    )
}


const ProductReview = async (
    { params }:
        {
            params: Promise<{
                productId: string;
                reviewId: string
            }>
        }) => {
    const { productId, reviewId } = await params;
    return (

        <div>
            the product ID is {productId}
            the review ID is {reviewId}
        </div>

    )
}


export default page