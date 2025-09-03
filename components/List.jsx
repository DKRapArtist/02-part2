function List(props) {
  return (
    <ul>
      {props.listItems.map((listItem, index) => (
        <li key={`li-${index}`} className="list-inside list-disc">
          {listItem.name}
        </li>
      ))}
    </ul>
  );
}

export default List;
