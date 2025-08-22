import { memo } from "react";

function TaskRow({ title, status, createdAt }) {
  const colorToDo = `#D41E02`;
  const colorDoing = `#FAD800`;
  const colorDone = `#02C212`;

  let statusStyle = { backgroundColor: "" };

  if (status === "Done") {
    statusStyle = { backgroundColor: colorDone };
  } else if (status === "To do") {
    statusStyle = { backgroundColor: colorToDo };
  } else if (status === "Doing") {
    statusStyle = { backgroundColor: colorDoing };
  }

  return (
    <>
      <td>{title}</td>
      <td style={statusStyle}>{status}</td>
      <td>{createdAt}</td>
    </>
  );
}

export default memo(TaskRow);
