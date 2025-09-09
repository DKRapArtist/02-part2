import InputField from "./Input-field";

const Form = (props) => {
  return (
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
  );
};

export default Form;
