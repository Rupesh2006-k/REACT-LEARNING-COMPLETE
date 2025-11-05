import React from "react";
import style from "./card.module.css";
import second from './hero.module.css'
const Practice = () => {
  return (
    <div className={style.main}>
      <h1 className={style.text}>Timer Count</h1>
      <p className={style.para}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet aliquam vero laborum, quaerat praesentium autem soluta tempora nostrum dolorum rem ex non earum quibusdam doloribus explicabo ratione cumque sit exercitationem quia debitis incidunt. Adipisci, eaque suscipit inventore ipsam esse magni ad ratione ea culpa nobis, in perspiciatis, consectetur temporibus quam.</p>
       <h1 id={second.hero}>Lorem ipsum dolor sit.</h1>
    </div>
  );
};

export default Practice;
