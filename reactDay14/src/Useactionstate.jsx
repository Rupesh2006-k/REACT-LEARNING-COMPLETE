/** @format */

import React, { useActionState } from "react";

const Useactionstate = () => {
  let handlesubmit = async (previousData, formData) => {
    let name = formData.get("name");
    let password = formData.get("password");

    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(name, password);

    if (name && password) {
      return "Done";
    } else {
      return "Error";
    }
  };

  const [data, action, pending] = useActionState(handlesubmit, undefined);
  return (
    <div>
      <form action={action}>
        <input type="text" name="name" placeholder="Name" />
        <br />
        <br />
        <input type="password" name="password" placeholder="Password" />
        <br />
        <br />
        <button disabled={pending}>Submit</button>
        <br />
        <br />
      </form>
    </div>
  );
};

export default Useactionstate;
