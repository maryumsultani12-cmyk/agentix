// for Creation Section Animation
var div1 = document.querySelector('.creat-1');
var div2 = document.querySelector('.creat-2');
var div3 = document.querySelector('.creat-3');

let count = 0;
let autoInterval;
function runAnimation() {
    [div1, div2, div3].forEach(d => {
        d.classList.remove('active');
        d.style.flex = "1";
    });

    if (count == 0) {
        div1.classList.add('active');
        div1.style.flex = "2";
    }
    else if (count == 1) {
        div2.classList.add('active');
        div2.style.flex = "2";
    }
    else if (count == 2) {
        div3.classList.add('active');
        div3.style.flex = "2";
    }
    count++;
    if (count > 2) {
        count = 0;
    }
}

function startInterval() {
    autoInterval = setInterval(runAnimation, 2000);
}

startInterval();

[div1, div2, div3].forEach((el, index) => {
    el.addEventListener('mouseenter', () => {
        clearInterval(autoInterval);

        [div1, div2, div3].forEach(d => {
            d.classList.remove('active');
            d.style.flex = "1";
        });
        el.classList.add('active');
        el.style.flex = "2";
    });

    el.addEventListener('mouseleave', () => {
        count = (index + 1) % 3;
        startInterval();
    });
});
// for form Section
function validateForm() {
    let name = document.getElementById("Name").value.trim();
    let email = document.getElementById("Email").value.trim();
    let message = document.getElementById("Message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (name.length < 5) {
        alert("enter a valid name");
        return;
    }
    else if (email.length < 5 || !email.includes("@") || !email.includes(".")) {
        alert("enter a valid email");
        return;
    }
    alert("Your message has been sent successfully!")
document.getElementById("myForm").reset();     
}

function subscribe() {
    let email = document.querySelector('.footer-input1').value.trim();
if (email === ""){
    alert("Please enter your email address.");
    return;
}
if (email.length < 10 || !email.includes("@") || !email.includes(".")){
    alert("Please enter a valid email address.");
    return;
}
alert("Thank you for subscribing to our newsletter!");

document.querySelector('.footer-input1').value = "";
}

function subscribeNew() {
    let email = document.querySelector('.footer-input').value.trim();
if (email === ""){
    alert("Please enter your email address.");
    return;
}
if (email.length < 10 || !email.includes("@") || !email.includes(".")){
    alert("Please enter a valid email address.");
    return;
}
alert("Thank you for subscribing to our newsletter!");

document.querySelector('.footer-input').value = "";
}


