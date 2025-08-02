import Tweet from "./Tweet"

import {memo} from "react"

const  MemoizedTweet = memo(Tweet);

function TweetList({tweets, onEditTweets , deleteTweets}){
 return (
    <ul className="border border mx-2 my-4">
        {
            tweets.map((tweet, index) =>(
                <li key={index}>
                    <MemoizedTweet 
                    key ={index}
                    id={tweet.id}
                    content={tweet.content} 
                    likeCount={tweet.likeCount}
                    createdAt={tweet.createdAt}
                    onEditTweets={onEditTweets}
                    deleteTweets={deleteTweets}
                    />
                </li>
            ))
        }
    </ul>
 )
}

export default TweetList