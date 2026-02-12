// Crea un componente TodoList che renderizza un tag ul con un tag li per ogni elemento contenuto nella variabile di stato items. La variabile di stato items dovrebbe essere un array di stringhe. Il componente TodoList dovrebbe anche contenere un tag input e un button. Quando il button viene cliccato, l'event handler dovrebbe aggiungere il valore del tag input all'array items.

import { useState } from "react";

// Modifica il componente TodoList in modo che l'input venga svuotato ogni volta che un Todo viene aggiunto all'array items.

// Modifica il componente TodoList aggiungendo un button "reset" che svuota l'array items quando cliccato.

// Modifica il componente TodoList aggiungendo un button "remove" a ogni tag li. Quando cliccato, l'event handler dovrebbe rimuovere l'elemento corrispondente dall'array items.

export function TodoList() {
  const [items, setItems] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  function handleClick() {
    setItems([...items, inputValue]);
    setInputValue("");
  }

  function handleReset() {
    setItems([]);
  }

  function handleRemove(indextoRemove: number) {
    setItems(items.filter((_, index) => index !== indextoRemove));
  }

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleClick}>Aggiungi</button>
      <button onClick={handleReset}>Reset</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => handleRemove(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Consigli Soluzione

// Visualizzazione degli elementi tramite ul/li.
// Input e aggiunta di item con bottone.
// Reset della lista con apposito bottone.
// Reset dell'input dopo aggiunta.
// Rimozione di elementi tramite bottone dedicato.

// import React, { useState, ChangeEvent, FC } from "react";

// export const TodoList: FC = () => {
//   const [items, setItems] = useState<string[]>([]);
//   const [inputValue, setInputValue] = useState<string>("");

//   function handleClick(): void {
//     if (!inputValue.trim()) return;
//     setItems([...items, inputValue]);
//     setInputValue("");
//   }

//   function handleReset(): void {
//     setItems([]);
//   }

//   function handleRemove(indexToRemove: number): void {
//     setItems(items.filter((_, index) => index !== indexToRemove));
//   }

//   function handleInputChange(e: ChangeEvent<HTMLInputElement>): void {
//     setInputValue(e.target.value);
//   }

//   return (
//     <div>
//       <input type="text" value={inputValue} onChange={handleInputChange} />
//       <button onClick={handleClick}>Aggiungi</button>
//       <button onClick={handleReset}>Reset</button>
//       <ul>
//         {items.map((item, index) => (
//           <li key={index}>
//             {item}
//             <button onClick={() => handleRemove(index)}>Remove</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };
