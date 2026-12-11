function Tasks(props) {
  return (
    <div className="task">

      <span className={props.completed ? "completed" : ""}>
        {props.task}
      </span>

      <div className="buttons">

        <button
          className="complete-btn"
          onClick={props.onComplete}
        >
          {props.completed ? "Undo" : "Completed"}
        </button>

        <button
          className="delete-btn"
          onClick={props.onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default Tasks;
