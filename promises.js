const promiseone = new Promise (function(resolve, reject){
    setTimeout(function(){
        console.log("async is completed");
        resolve()
    },2000)
})
promiseone.then(function(){
    console.log('task is completed')
})

const promise3 =new Promise (function(resolve, reject){
    setTimeout(function(){
        console.log("async2 is completed");
        resolve({user : "altaf" , email : "altaf@g.com"})
    },2000)
})
promise3.then(function(user){
   console.log(user)
})

const promise4 =new Promise (function(resolve, reject){
    setTimeout(function(){
        let error = false //if true it will return error in console
        if(!error){
             resolve({username : "altaf" , email : "altaf@g.com"})
        }
        else{
            reject('something is wrong')
        }
        
    },2000)
})
promise4.then((user)=>{
   console.log(user);
   return user.username
})
.then((username)=>{
    console.log(username);
})
.catch(function(error){
    console.log("error") 
})

const promise5 =new Promise (function(resolve, reject){
    setTimeout(function(){
        let error = false //if true it will return reject block in console
        if(!error){
             resolve({username : "javascript" , email : "altaf@g.com"})
        }
        else{
            reject('js is wrong')
        }
        
    },2000)
})
async function consumeprom5(){
    try{
        const response = await promise5
        console.log(response)
    }
    catch(error){
        console.log(error)
    }
}
consumeprom5()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://dummy-json.mock.beeceptor.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }
// getAllUsers()

fetch('https://dummy-json.mock.beeceptor.com/users')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))
