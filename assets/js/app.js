const cl = console.log;

const blogForm = document.getElementById("blogForm")
const titleControl = document.getElementById("title")
const contentControl = document.getElementById("content")
const blogContainer = document.getElementById("blogContainer")
const spinner = document.getElementById("spinner")

const blogsArr = [
  {
    title: 'ES6',
    content: 'ES6 (ECMAScript 6) introduced modern JavaScript features.'
  },
  {
    title: 'Promises and Async/Await',
    content: 'Promises and async/await are used to handle asynchronous operations.'
  }
];




function addBlog(newBlog){
    return new Promise((resolve, reject) => {
      setTimeout(() => {
         let success = Math.random() > 0.2;

         if(success){
            blogsArr.push(newBlog);
             resolve({
                  msg : 'New Blog Created Successfully !!!',
                  data : {
                         ...newBlog, 
                         id : Date.now().toString()
                  }
             });
         }else{
              reject({
                 msg : 'Something Went Wrong while creating Blog !!!'
              });
         }
      }, 700)
    });
}

function fetchBlogs(){
     return new Promise((resolve, reject) => {
      setTimeout(() => {
         let success = Math.random() > 0.2;

         if(success){
             resolve(blogsArr)
         }else{
              reject('Something Went Wrong while Fetching Blog !!!');
         }
        }, 400)
    });

}

function templating(arr){
    let result = "";
       arr.forEach(blog => {
         result += `<div class = "card mb-3 p-3">
                       <h2> ${blog.title} </h2>
                       <p> ${blog.content} </p>
                       </div>`;
       });
       blogContainer.innerHTML = result;
}

async function loadBlogs(){
    spinner.classList.remove('d-none');

    try{
       const blogs = await fetchBlogs()
          cl(blogs);

    }catch(err){
       cl(err);
    }finally{
       spinner.classList.add('d-none');
    }

}


async function onBlogSubmit(eve){
    eve.preventDefault();
      spinner.classList.remove('d-none') 

    const NEW_BLOG ={
          title: titleControl.value,
          content : contentControl.value
    };

    try{
      const createRes = await addBlog(NEW_BLOG);
           cl(createRes)

           blogForm.reset();

           const blogs = await fetchBlogs()
             cl(blogs);

             templating(blogs)
    }catch(err){
        cl(err);

    }finally{
       spinner.classList.add('d-none') 
    }
}

loadBlogs();
blogForm.addEventListener('submit', onBlogSubmit)