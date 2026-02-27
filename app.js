// let button = document.querySelector('button');
// button.addEventListener("mouseover", function () {
//     button.style.cssText = `
//     cursor:pointer;
//     font-size:20px;
//     background:red;
//     `
// })

function contact() {
    let fname = document.getElementById("fname").value;
    let subject = document.getElementById("subject").value;
    let tell = document.getElementById("tell").value;
    let msg = document.getElementById("msg").value;

    if (fname == "") {
        alert('Fullname not found')
    } else if (subject == "") {
        alert('Subject not found')
    } else if (tell == "") {
        alert('Tell not found')
    } else if (msg == "") {
        alert('Message not found')
    } else {
        alert("Message Succesfully Sended")
    }

}