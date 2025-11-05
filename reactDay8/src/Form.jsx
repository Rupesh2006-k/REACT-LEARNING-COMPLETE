import React from 'react'

function handleForm(evt){
  evt.preventDefault()
  let i = evt.target.elements[0].value  // input ka value
  console.log("form was submitted");
  console.log(evt.target.elements[0].value);
}

const Form = () => {
  return (
    <div>
      <form onSubmit={handleForm}>
        <input type="text" placeholder="Write something here" />
        <button>Submit form</button>
      </form>
    </div>
  )
}

export default Form
