import "./Row.css";
import MazeGrid from "./MazeGrid";

export default function Row({items}) {
  return <div className={`row`}>

    {
      items.map((item, index) => {
      return <MazeGrid type={item} key={index} />
    })
    
    }
  
  
  </div>;
}
