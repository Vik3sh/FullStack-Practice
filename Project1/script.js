const priceEl=document.getElementById("curr-price")
const targetEl=document.getElementById("target-price")
// async function getData(){
//     try{
//         const response = await fetch("https://api.coinbase.com/v2/prices/BTC-USD/spot")
//         const data =await  response.json();
//         console.log(data.data.amount);
//     }catch(err){
//         console.log(err);
//     }
    
// }

setInterval(async () => {
    try{
        const response = await fetch("https://api.coinbase.com/v2/prices/BTC-USD/spot")
        const data =await  response.json();

        priceEl.textContent= `Current Price ${data.data.amount}`;
        const targetVal=parseFloat(targetEl.value)
        const currVal=parseFloat(data.data.amount)
        if(targetVal<=currVal){
            //we need to chage the color
            document.body.style.backgroundColor = "green";
            
        }else{
            document.body.style.backgroundColor = "red";
        }
    }catch(err){
        console.log(err);
    }
},3000);