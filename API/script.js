// 🌟 Initial Redux State
let reduxState = {
  post: 0,
  name: "Rupesh Kushwaha",
  age: 18
};

// 🌟 Reducer Function (pure function)

//                   object  ek condition ke jesa 
//                    |       |
function reducerFunc(state, action) {
   console.log("A : ",action ,state);
   
    if (action.type === "post/in") {
    // Increment post by 1
    return { ...state, post: state.post + 1 };
  } 
  
  else if (action.type === "post/dec") {
    // Decrement post by 1
    return { ...state, post: state.post - 1 };
  } 
  
  else if (action.type === "post/inBy") {
    // Increment post by given payload
    return { ...state, post: state.post + action.payload };
  } 
  
  else if (action.type === "post/reset") {
    // Reset post count to 0
    return { ...state, post: 0 };
  } 
  
  else if (action.type === "name/change") {
    // Change name using payload
    return { ...state, name: action.payload };
  }

  // Agar action match nahi hua toh wahi state wapas bhej do
  return state;
}

// 🌟 Actions Simulation
reduxState = reducerFunc(reduxState, { type: "post/in" });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/in" });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/in" });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/in" });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/dec" });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/inBy", payload: 20 });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/inBy", payload: 20 });
console.log(reduxState);

reduxState = reducerFunc(reduxState, { type: "post/reset" });
console.log(reduxState);

