
import type { Comment } from "../../types/Types";

interface CommentListProps {
    comments:Comment[]
};

const CommentList = ({comments}: CommentListProps) => {

    const list = comments.map(comment => {
        return(<li>{comment.body}</li>)
    });

    return(<ul>{list}</ul>)

}

export default CommentList;