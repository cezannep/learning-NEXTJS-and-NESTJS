export const instant = false
const page = async (
    {params,searchParams}:
    {params:Promise<{deffId:string}>;
    searchParams:Promise<{pablo:string}>
  }
) => {

  const {deffId} = await params;
  const {pablo} = await searchParams;
  return (
    <div>{deffId} =========== {pablo}</div>
  )
}

export default page