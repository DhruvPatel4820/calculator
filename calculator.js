let allbtn = document.querySelectorAll(".btn");
let display = document.querySelector(".inputbox");
let string = "";
// Array.from(allbtn).forEach((btn) => {
//   btn.addEventListener("click", (e) => {
//     // console.log(e.target.innerHTML)
//     if (e.target.innerHTML == "=") {
//       string = eval(string);
//       display.value = string;
//     }else if (e.target.innerHTML == "c") {
//       string = "";
//       display.value=string
//       return;
//     } else {
//       string += e.target.innerHTML;
//       display.value = string;
//     }
//   });
// });

for (btn of allbtn) {
  btn.addEventListener("click", (e)=>{
    let value = e.target.innerHTML;
    if(value=="c"){
        string="";
        display.value=string;
        return;
    }
    if(value=="="){
        string = eval(string);
        display.value=string
    }else{
        string += value;
        display.value=string;
    }
  });
}

