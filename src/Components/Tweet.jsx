import { useState } from "react";

export default function Tweet({id, content, likeCount, createdAt , onEditTweets,deleteTweets}) {
  const [isEditing, setIsEditing] = useState(false);
  return (
    <div className="flex flex-col flex-1 py-4 px-6 border  border-black">
      <div className="flex justify-between ">
        <div className="text-black text-[20px] w-[50%] gap-6  ">
          {isEditing ? (
            <input
              type="text"
              className="w-full border py-2 px-2 focus:outline:none"
              value={content}
              onChange={(e) =>onEditTweets({
                id:id,
                content:e.target.value,
                likeCount:likeCount,
                createdAt:createdAt

              })}
            />
          ) : (
            content
          )}
        </div>
        <div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-green-400 rounded-md px-8 py-2 text-white"
          >
            {isEditing ? "Save" : "Edit"}
          </button>
       
        <div>
          <button
            onClick={() => deleteTweets(id)}
            className="bg-red-400 rounded-md px-8 py-2 text-white"
          >
            Delete
          </button>
        </div>
         </div>
        </div>
      </div>

      <div className="flex justify-between px-4 items-end gap-6">
        <div className="font-italic text-[18px] py-1 text-[12px]">
          <span className="font-semibold text-[16px] ">Likes :</span>
          {likeCount}
        </div>
        <div className="font-italic text-[18px] py-1 text-[12px]">
          <span className="font-semibold text-[16px] ">Twitted At: </span>
          {createdAt}
        </div>
      </div>
    </div>
  );
}
