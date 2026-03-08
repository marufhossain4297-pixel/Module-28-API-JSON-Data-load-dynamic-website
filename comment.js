const comment = () => {
    const url = 'https://jsonplaceholder.typicode.com/comments'
    fetch(url)
        .then(comm => comm.json())
        .then(commJson => commPost(commJson))
}
comment()

// "postId": 1,
// "id": 1,
// "name": "id labore ex et quam laborum",
// "email": "Eliseo@gardner.biz",
// "body": "laudantium enim quasi est quidem magnam voluptate ipsam eos tempora quo necessitatibus dolor quam autem quasi reiciendis et nam sapiente accusantium"

const commPost = (comments) => {
    //1.
    const commentContainer = document.getElementById('comment-container')
    commentContainer.innerHTML = ''

    //2.
    comments.forEach(comment => {
        const commentBox = document.createElement('div')
        commentBox.innerHTML = `
        <div class="commentOne">
            <p><span style="font-weight: bold;">PostId:</span> ${comment.postId}</p>
            <p><span style="font-weight: bold;">Id:</span> ${comment.id}</p>
            <p><span style="font-weight: bold;">Name:</span> ${comment.name}</p>
            <p><span style="font-weight: bold;">Email:</span> <span style = "color: red">${comment.email}</span></p>
            <p><span style="font-weight: bold;">Description:</span> ${comment.body}</p>
        </div>
        `
        commentContainer.append(commentBox)
    });
}