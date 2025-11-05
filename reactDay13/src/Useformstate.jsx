"use client";

import { useFormStatus } from "react-dom";

export default function UseFormStatusDemo() {
  async function submit(formData) {
    "use server"; // ye bahut important hai
    await new Promise((res) => setTimeout(res, 2000));
    console.log("Hello", formData.get("name"));
  }

  function Customer() {
    const { pending } = useFormStatus();

    return (
      <>
        <input type="text" name="name" placeholder="Enter name" />
        <br />
        <br />
        <input type="text" name="review" placeholder="Enter review" />
        <br />
        <br />
        <button type="submit" disabled={pending}>
          {pending ? "Submitting..." : "Submit"}
        </button>
      </>
    );
  }

  return (
    <form action={submit}>
      <Customer />
    </form>
  );
}
