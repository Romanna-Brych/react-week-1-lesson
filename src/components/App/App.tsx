import "./App.css";
import CatInfo from "../CatInfo/CatInfo";
import cats from "../../cats.json";

// const cat = {
//   id: 1,
//   name: "Mr. Whiskerson",
//   age: 3,
//   email: "whiskerson@catmail.com",
//   image: "https://cataas.com/cat/says/Hello",
//   available: true,
// };

function App() {
  return (
    <div>
      <ul>
        {cats.map((cat) => (
          <li key={cat.id}>
            <CatInfo cat={cat} />
          </li>
        ))}
      </ul>
      {/* <CatInfo cat={cat} /> */}
      {/* <CatInfo
        name="Sir Pounce-a-lot"
        image="https://cataas.com/cat/says/Meow"
        age={2}
        available={false}
      /> */}
    </div>
  );
}

export default App;
