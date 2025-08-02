import React, { memo, useCallback, useState } from 'react'
import TweetList from './Components/TweetList'

import {initailDummyTweets, initailDummyTweets as tweets} from './utils/helper'
import AddTweet from './Components/AddTweet'



export default function App() {


  const [tweets, setTweets] = useState(initailDummyTweets)
 
    const MemoAddTweet = memo(AddTweet)
  const handleAddTweets =useCallback((text) =>{
    let nextId = tweets.length> 0 ? tweets[tweets.length-1].id +1 :0
    setTweets((prev) =>[...prev,{
      id:nextId,
      content:text,
      likeCount:Math.floor(Math.random()*10),
      createdAt:new Date().toISOString().replace('T', ' ').split('.')[0]
    }])
  },[tweets])

  

  const handleEditTweet =useCallback((tweet) =>{
    console.log("tweets:", tweet , "t", tweets)
    const newValue = tweets.map((item) =>{
       return item.id === tweet.id ? {
        ...item,
        ...tweet
       } : item
    })
    setTweets(newValue)
  },[tweets])
  
  const deleteTweets = useCallback((id) =>{
      const newTweets = tweets.filter((item) =>{
        return item.id !== id
      })
      setTweets(newTweets)
  },[tweets])

  const sortTweets = useCallback(() =>{
    tweets.sort((t1,t2) => new Date(t2.createdAt) - new Date(t1.createdAt))
    setTweets([...tweets])
  },[tweets])

  return (
    <div>
      <MemoAddTweet onAddTweets ={handleAddTweets}/>
      <button 
      onClick={sortTweets}
      className='mx-2 py-2 px-6 rounded-[15px] text-white cusror-pointer bg-yellow-400'>Sort Tweet By CreatedAt</button>
      <TweetList tweets={tweets} onEditTweets ={handleEditTweet} deleteTweets={deleteTweets}/>
    </div>
  )
}
