const setEl=document.getElementById("setbutton");
const clearEl=document.getElementById("clearbutton");
const textEl=document.getElementById("testText")

function setText(){
    //user is allowed to type
    textEl.value="this is the text entered by user and now allowed to type"
}

function clearText(){
    //the entered text is cleared
    if(textEl.value){
        textEl.value=" ";
        
    }
}
setEl.addEventListener("click", setText);
clearEl.addEventListener("click", clearText);