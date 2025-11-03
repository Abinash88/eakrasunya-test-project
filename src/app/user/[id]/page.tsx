import SingleUser from "@/components/pages/single-user";
import { notFound } from "next/navigation";


type Params = {
    id:string
}

type Props = {
  params: Promise<Params>;
};


export default  async function page({params}:Props) {
    const param = await params
    if(!param?.id)return notFound()
  return (
    <div>
        <SingleUser id={param.id}/>
    </div>
  )
}
