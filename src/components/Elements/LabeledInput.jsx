import React from "react";
import Input from "./Input";

function LabeledInput(props) {
  const { label, id, ...rest } = props;

  return (
    <>
      <label htmlFor={id} className="block text-sm text-gray-01 mb-2">
        {label}
      </label>
      <Input id={id} {...rest} />
    </>
  );
}

export default LabeledInput;
