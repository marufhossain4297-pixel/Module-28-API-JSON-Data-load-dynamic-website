const loadPost = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts'
    fetch(url)
    .then(res => res.json())
    .then(data =>{
        diplayPost(data)
    })
}
const diplayPost = (posts) => {

    //1. get the container
    const postContainer = document.getElementById('post-container')
    postContainer.innerHTML = ''
    // console.log(postContainer)

    // for (let i = 0; i < posts.length; i++){
    //     console.log(posts)
    // }

    // for(const post of posts){
    //     console.log(post)
    // }

    posts.forEach(post => {
        //2. get li for all title
        const div = document.createElement('div')
        div.innerHTML = `
        <div class="post-card">
            <h2>${post.title}</h2>
            <div class="c">
                <p> UserId: ${post.userId} </p>
                <p> Id: ${post.id} </p>
            </div>
            <p class="p"> ${post.body} </p>
        </div>
        `
        
        //3. appned child
        postContainer.append(div)
        // console.log(post)
    });
}

loadPost()