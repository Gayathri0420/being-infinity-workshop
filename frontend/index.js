const users=[
    {
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },
    {
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female"
    },
]
var curid=0;
function toggleuser(){
    if(curid==0) curid=1;
    else curid=0;
    const username=document.getElementById("user-name");
    username.innerText=users[curid].name;
    const userimage=document.getElementById("user-image");
    userimage.src=users[curid].image;
    const usergender=document.getElementById("user-gender");
    usergender.innerText=users[curid].gender;
}
function randomuser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const usergender=document.getElementById("user-gender");
        usergender.innerText=data.results[0].gender;
         const username=document.getElementById("user-name");
        username.innerText=data.results[0].name.first+" "+data.results[0].name.last;
        const userimage=document.getElementById("user-image");
        userimage.src=data.results[0].picture.large;
    })
}