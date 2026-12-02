
const page = async(
    {params}:
    {params:Promise<{slug:string[]}>}
) => {

  const {slug} =await params;
if(slug?.length === 2){
  return (
    <div>the id is {slug[0]} and the other id is {slug[1]} </div>
  )
}
if(slug?.length === 1){
  return (
    <div>the id is {slug[0]} 00000 </div>
  )
}
  return (
    <div className="text-3xl">this is the common page for the slugs</div>
  )
}

export default page