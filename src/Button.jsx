import "./Button.css";

export default function Button({actionButton,content,shouldDisable}) {


  
  return <button disabled={shouldDisable} onClick={actionButton} >
    {content}
  
  </button>;
}
