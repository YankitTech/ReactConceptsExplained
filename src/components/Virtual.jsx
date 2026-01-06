import { useState } from "react";
import { List } from "react-virtualized";
import "react-virtualized/styles.css";

export default function Virtual() {
const [arr, setArr] = useState([]);

function handleClick() {
const newArr = [];
for (let i = 0; i < 5000000; i++) {
newArr.push(i);
}
setArr(newArr);
}

const rowRenderer = ({ index, key, style }) => (
<div key={key} style={style}>
Item {arr[index]}
</div>
);

return (
<>
<h1>This is virtualization</h1>


  <button onClick={handleClick}>Click me</button>

  <div>
    <h3>This is virtualisation</h3>

    <List
      width={300}
      height={400}
      rowCount={arr.length}
      rowHeight={35}
      rowRenderer={rowRenderer}
    />
  </div>
</>



);
}