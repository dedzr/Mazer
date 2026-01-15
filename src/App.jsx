import "./App.css";
import Button from "./Button";
import Row from "./Row";
import { useState,useRef } from "react";
export default function App() {
  const initialMaze = generateMaze(20, 20);

  const [maze, setMaze] = useState(initialMaze);
  const shouldStop = useRef(true);
  const [isRunning, setIsRunning]=useState(false);


  

  function refreshMaze() {
    shouldStop.current=true;
    const newMaze = generateMaze(20, 20);
    setMaze(newMaze);
    setIsRunning(false);
    
  }


 

  const sleep = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));


  async function resetMaze()
  {

    
    setMaze((prevMaze) => {
      const newMaze = [...prevMaze];
      for(let i = 0; i < newMaze.length; i++)
      {
        for(let j = 0; j < newMaze[i].length; j++)
        {
          if(newMaze[i][j] === "visited")
          {
            newMaze[i][j] = "path";
          }
        }
      }

      return newMaze;

      
    });


    await new Promise(resolve => setTimeout(resolve, 0));
    
  
  }

  function getNeighbors(node) {
    console.log(node);
    const [x, y] = node;
    const neighbors = [];
    if (x > 0) neighbors.push([x - 1, y]);
    if (x < maze[0].length - 1) neighbors.push([x + 1, y]);
    if (y > 0) neighbors.push([x, y - 1]);
    if (y < maze.length - 1) neighbors.push([x, y + 1]);
    return neighbors;
  }

  async function visitToCheck(node) {
    const [x, y] = node;

    

    setMaze((prevMaze) => {
      const newMaze = [...prevMaze];
      if(newMaze[y][x] !== "start" && newMaze[y][x] !== "end") 
        newMaze[y][x] = "visited" ;
      return newMaze;
    });

    
    await sleep(100);
    

    

    return maze[y][x] === "end";
  }

  const key = (node) => {
    const [x, y] = node;

    return `${x},${y}`;
  };

  async function dfs(startNode) {
     resetMaze();
    setIsRunning(true);
  
    shouldStop.current = false;
    

    const stack = [startNode];
    const visited = new Set();
    visited.add(key(startNode));
    while (stack.length > 0) {
      if(shouldStop.current)
        return;
      
      const currentNode = stack.pop();
     
      for (const neighbor of getNeighbors(currentNode)) {
        
        if (
          !visited.has(key(neighbor)) &&
          maze[neighbor[1]][neighbor[0]] !== "wall"
        ) {
          stack.push(neighbor);
          visited.add(key(neighbor));
          if ( await visitToCheck(neighbor)) {
            setIsRunning(false);
            return true;
          }
        }
      }
    }

    setIsRunning(false);

    return false;
  }

  async function bfs(startNode) {

     resetMaze();
    setIsRunning(true);
    
   
    
    
    shouldStop.current = false;
    const queue = [startNode];
    const visited = new Set();
    visited.add(key(startNode));
    
    while (queue.length > 0) {
      if(shouldStop.current)
        return;
      
      const currentNode = queue.shift();

      for (const neighbor of getNeighbors(currentNode)) {
        
        if (
          !visited.has(key(neighbor)) &&
          maze[neighbor[1]][neighbor[0]] !== "wall"
        ) {
          queue.push(neighbor);
          visited.add(key(neighbor));

          if (await visitToCheck(neighbor)) {
            setIsRunning(false);
            return true;
          }
        }
      }
    }

    setIsRunning(false);

    return false;
  }

  function generateMaze(height, width) {
    const matrix = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => "wall"),
    );

    function isValidPath(x, y) {
      return (
        x >= 0 && x < width && y >= 0 && y < height && matrix[y][x] === "wall"
      );
    }

    function carvePath(x, y) {
      matrix[y][x] = "path";

      const directions = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ].sort(() => Math.random() - 0.5);

      for (const [dx, dy] of directions) {
        const newX = x + dx * 2;
        const newY = y + dy * 2;

        if (isValidPath(newX, newY)) {
          matrix[y + dy][x + dx] = "path";
          carvePath(newX, newY);
        }
      }
    }

    carvePath(1, 1);

    matrix[1][0] = "start";
    matrix[height - 2][width - 1] = "end";

    return matrix;
  }

  return (
    <>
      <div className="outer-container">
        <div className="buttons-container">
          <Button actionButton={refreshMaze} content={"Refresh Maze"} />
          <Button shouldDisable={isRunning} actionButton={() => dfs([1, 0])} content={"DFS"} />
          <Button shouldDisable={isRunning} actionButton={() => bfs([1, 0])} content={"BFS"} />
        </div>

        <div className="maze-container">
          {maze.map((row, index) => {
            return <Row items={row} key={index}></Row>;
          })}
        </div>
      </div>
    </>
  );
}
