import { useState } from "react";
import List from "../components/list";
import InputField from "../components/Input-field";

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456", id: 1 },
    { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ]);
  const [newName, setNewName] = useState("");
  const [newNum, setNewNum] = useState("");
  const [filtered, setFiltered] = useState([...persons]);

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-4xl font-bold">Phonebook</h1>
      <InputField
        text="Filter"
        handleChange={(event) =>
          setFiltered(
            persons.filter((element) =>
              element.name
                .toUpperCase()
                .startsWith(event.target.value.toUpperCase()),
            ),
          )
        }
      />

      <form
        className="flex flex-col gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (persons.some((person) => person.name === newName)) {
            window.alert(`Entry "${newName}" already exists im the phonebook.`);
          } else {
            setPersons([...persons, { name: newName, number: newNum }]);
          }
        }}
      >
        <div>
          <InputField
            text="Name"
            handleChange={(event) => setNewName(event.target.value)}
          />
          <InputField
            text="Number"
            handleChange={(event) => setNewNum(event.target.value)}
          />
        </div>
        <div>
          <button className="border-1 border-black px-4 py-2" type="submit">
            Add
          </button>
        </div>
      </form>
      <div>
        <h2 className="text-2xl font-bold">Numbers</h2>
        <List listItems={filtered} />
      </div>
    </div>
  );
};

export default App;
