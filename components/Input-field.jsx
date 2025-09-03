const InputField = (props) => {
  return (
    <label className="inline-block border-1 border-black px-2 py-1">
      {props.text} :
      <input
        className="ml-1 p-1"
        type="text"
        onChange={props.handleChange}
      ></input>
    </label>
  );
};

export default InputField;
