
const result = fetch("index.json")
result.then((res)=>{
    // console.log(res)
    return res.json()
}).then((msg)=>{
    console.log(msg)
})


//fetch
//XMLXttpRequest
//Axios

