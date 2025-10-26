import { useParams } from "react-router-dom";
export default function Param() {
  const { id } = useParams();
  return <h2>Hello User #{id}</h2>;
}
