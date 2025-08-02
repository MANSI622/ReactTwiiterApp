import { useState } from "react";

function AddTweet({onAddTweets}) {
    
  const [text, setText] = useState("");

  const keyFun =(event) =>{
    if(event.key == 'Enter'){
    addingTweets(text)
    }
  }

  function addingTweets(text){
    if(text.trim().length === 0){
        alert("can not add empty twiiter")
        return;
    }
     onAddTweets(text)
     setText("");
    
  }

  return (
    <div className="mx-6">
      <div className="my-4 flex gap-6">
        <input
          type="text"
          placeholder="Add Tweet...."
          name="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={keyFun}
          className="w-full  py-2 px-6 bg-white focus:outline-none border"
        />

        <button
        onClick={() => addingTweets(text)}
        className="text-white whitespace-nowrap text-[18px] bg-blue-400 py-2 px-4">Add Tweet</button>
      </div>
    </div>
  );
}

export default AddTweet;
