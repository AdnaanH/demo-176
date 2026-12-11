import {redirect} from 'next/navigation';
export default function LiveShow({params}:{params:{id:string}}){redirect(`/live?show=${encodeURIComponent(params.id)}`)}
