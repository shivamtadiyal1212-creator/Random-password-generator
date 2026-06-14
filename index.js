const btnE1=document.querySelector(".btn");
const copyIcon=document.querySelector(".fa-copy");
const input1=document.querySelector("#input");
const alertContainer=document.querySelector(".alert-container")
btnE1.addEventListener("click", ()=>
{
    createPassword();
})
copyIcon.addEventListener("click", ()=> {

    copyPassword();
    if(input1.value){

        alertContainer.classList.remove("active");
    setTimeout(()=>{
        alertContainer.classList.add("active");
        
    },2000);
    }
    
        });
function createPassword(){
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{};:'\"\\|<>/?";
    const passwordlength= 14;
    let password="";
    for (let index = 0; index < passwordlength; index++) {
        
        const randomNum=(Math.random()*chars.length);
            password+=chars.substring(randomNum,randomNum+1);

        
    }
   
    console.log(password);
    input1.value=password;
    alertContainer.innerText=password + " Copied!";
}
function copyPassword(){
   
    input1.setSelectionRange(0,999);    



     navigator.clipboard.writeText(input1.value);
    


}