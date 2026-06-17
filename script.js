(function(){
emailjs.init("qanFVOkmzehjBOMaV");
})();

document.getElementById("requestForm").addEventListener("submit", function(e){

e.preventDefault();

let requirement = document.getElementById("requirement").value;
let name = document.getElementById("name").value;
let phone = document.getElementById("phone").value;
let email = document.getElementById("email").value;
let location = document.getElementById("location").value;

let templateParams = {
requirement: requirement,
name: name,
phone: phone,
email: email,
location: location
};

emailjs.send("service_z0q2olc","template_pwcz3a6",templateParams)
.then(function(){

document.getElementById("status").innerText =
"✅ Request sent successfully!";

document.getElementById("requestForm").reset();

}, function(error){

document.getElementById("status").innerText =
"❌ Failed to send request.";

});

});