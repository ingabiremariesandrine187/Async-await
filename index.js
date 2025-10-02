// // // the Api we are going to use https://jsonplaceholder.typicode.com/users
// // // ascyn and await
// // async function fetchData(){
// // try{
// //     //here we make an API Request
// //     const reponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`) ;
// // //check if the request is successful
// // if (!response.ok){
// //  throw new Error(`HTTP error!status: ${response.status}`);
// // }
// // //parese the Json response
// // const data = await response.json();
// //  //return
// //  return data;
// // }catch (error) {     
// //     console.error("error fetching user data:" ,error)
// // return null;
// // }

// // }
// //  async function displayUser(){
// //      const user =  await fetchData(1);
// //  }
// //   if(user){
// //         console.log("user name:", user.name);
// //         console.log("user email", user.email)
// //     }else{
// //         console.log("user not found")

// //     }



// // Fetched api: https://jsonplaceholder.typicode.com/users
// // async/await
// async function fetchData(userId) {
//     try{
//     // 1. make an api request
//     const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
// // console.log(response)
//     // 2. check id the request is successful
//     if(!response.ok){
//      throw new Error(`HTTP error! status: ${response.status}`)
//     }
//     //parse the json response
//     const data = await response.json();
//     return data
// } catch(error){
//     console.log("Error fetching user data: ",error)
// }
// }

// async function displayUser() {
//     const user = await fetchData(1); // <-- you defined user here
//     if(user){
//         console.log("user name:", user.name);
//         console.log("user email", user.email)
//     }else{
//         console.log("user not found")
//     }
// }
// displayUser()

// async function fetchDataForAllUsers() {
//     try{
//     // 1. make an api request
//     const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
// // console.log(response)
//     // 2. check id the request is successful
//     if(!response.ok){
//      throw new Error(`HTTP error! status: ${response.status}`)
//     }
//     //parse the json response
//     const data = await response.json();
//     return data
// } catch(error){
//     console.log("Error fetching user data: ",error)
// }
// }
// // displaying all users along with their ids,names and emails
// async function displayAllUsers(){
//     const users = await fetchDataForAllUsers()
//     if(users && users.length>0){
//     users.forEach(user => {
//         console.log("user id:", user.id)
//          console.log("user name:",user.name)
//          console.log("user email",user.email)
//     });
// } else{
//     console.log("no user found")
// }
// }
// displayAllUsers();
    
async function fetchPosts(){
    try{
        //make a request to posts endpoint
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        //check if response is okay
        if(!response.ok){
            throw new Error("GTTP Error:" + response .status);
        }
        //convert to JSON
        const posts = await response.json();
        //show only first 5 post
        console.log("First 5 posts");
        posts.slice(0,5).forEach(post => {
            console.log(`- ${post.title}`);
        });
    }catch (error){
        console.error("error fetching posts:",error.message);

    }
}
fetchPosts();








