// function readFileData(callback){
//     return setTimeout(()=>{
//         callback("async data")
//     }, 1000)
// }

//  readFileData(data=>{
//     console.log(data)
//  });

// function readFileData(){
//     return setTimeout(()=>{
//         return "async data"
//     }, 1000)
// }
// const data = readFileDat();
// console.log(data);
//******************************************************** */
// function readFileone(callback) {
//     return setTimeout(() => {
//         callback("async data")
//     }, 1000)
// }


// function readFiletwo(callback) {
//     return setTimeout(() => {
//         callback("async data")
//     }, 1000)
// }



// function readFilethree(callback) {
//     return setTimeout(() => {
//         callback("async data")
//     }, 1000)
// }




// readFileone(data => {
//     console.log(data)
//     readFiletwo(data => {
//         console.log(data)
//         readFilethree(data => {
//             console.log(data)
//         })
//     })
// })
//*************************************************************** */

//Promisis

// let data = new Promise((resolve, reject) => {
//     return setTimeout(() => {
//         let a = true
//         if (a) {
//             resolve("data fetched ")
//         } else {
//             reject("Error found")
//         }
//     }, 1000)
// })

// data.then(dat => {
//     console.log(data)
// }).catch(err => {
//     console.log(err)
// })


function readFilethree(callback) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("async data three")
        }, 1000)
    })
}
function readFiletwo(callback) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("async data two")
        }, 1000)
    })
}

function readFileone(callback) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("async data one ")
        }, 1000)
    })
}


// readFilethree().then(data => {
//     console.log(data)
// }).catch(err => {
//     console.log(err)
// })

//promise chaining
readFileone()
    .then(data => {
        console.log(data)
        return readFilethree()
    })
    .then(data =>{
        console.log(data)
        return readFiletwo()
    })
    .then(data=>{
        console.log(data)
    })
    .catch(err=>{
        console.log(err)
    })