import "./Post.css";
function Post({postName = "no title" , children = "no contant"}) {
    
    return(
        <div>
        <div className="post">
            <h1>{postName}</h1>
            <p>{children}</p>
        </div>
        </div>
    )
}
export default Post;