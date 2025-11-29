import { useActionState ,use} from "react";

import { OpinionsContext } from "../store/opinions-context.jsx";
import Submit from "./Submit.jsx";

export function NewOpinion() {

const {addOpinion}=use(OpinionsContext);

  async function shareOpinionAction(prevState,fromdata) {
    const title = fromdata.get("title");
    const userName = fromdata.get("userName");
    const body = fromdata.get("body");

    let errors = [];
    if (title.length < 5) {
      errors.push("Title must be at least 5 characters long");
    }
    if (body.trim().length < 10|| body.trim().length > 300  ) {
      errors.push("Opinion must be between 10 and 300 characters long");
    }
    if (!userName.length > 0) {
      errors.push("User Name is required");
    }
    if (errors.length > 0) {
      return { errors, enteredValues: { title, userName, body } };
    }
   await  addOpinion({ title, userName, body });
    return{errors:null}
  }
  const [fromState,fromAction,pending]= useActionState(shareOpinionAction,{errors:null,enteredValues:{title:"",userName:"",body:""}});
  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={fromAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input type="text" id="userName" name="userName" defaultValue={fromState.enteredValues?.userName}/>
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" defaultValue={fromState.enteredValues?.title}/>
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea id="body" name="body" rows={5}defaultValue={fromState.enteredValues?.body}></textarea>
        </p>
        {fromState.errors && (
          <ul className="errors">
            {fromState.errors.map((errors) => ( <li key={errors}>{errors}</li> 
          ))}
          </ul>
        )}
        <Submit/>
      </form>
    </div>
  );
}
