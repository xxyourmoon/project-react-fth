import React from "react";

function CheckBox(props) {
  const { label, id, name = id } = props;

  return (
    <>
      <input
        type="checkbox"
        className="text-sm accent-primary"
        name={name}
        id={id}
      />
      <label htmlFor={id} className="text-sm text-gray-01 ml-6">
        {label}
      </label>
    </>
  );
}

export default CheckBox;
