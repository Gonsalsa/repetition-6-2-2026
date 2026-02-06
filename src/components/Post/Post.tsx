
import { useEffect, useState } from "react";
import GetPostComments from "../../services/CommentService";
import CommentList from "../CommentList/CommentList";
import type { Comment } from "../../types/Types";

interface PostProps{
    id: number;
}


const Post = ({id}:PostProps) => {

    //This is a state variable that holds all the comments for the blogPost
    const[comments, setComments] = useState<Comment[]>([]);

    //First time this code runs it makes a call and get comments
    useEffect(() => {
        GetPostComments(id)
        .then(commentList => setComments(commentList));
    },[]);

    return(<>
        <h3>Here is info about the blog post!</h3>
        <p>Here is the body for all the comments</p>
        <CommentList comments={comments}/>
    </>);
}

export default Post;