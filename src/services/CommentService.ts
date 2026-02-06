//import { Comment } from "../types/Types";

const GetPostComments = async (id:number) => {

    const url = "https://jsonplaceholder.typicode.com/posts/" + id + "/comments";

    return await fetch(url).then((response) => response.json());

};

export default GetPostComments;