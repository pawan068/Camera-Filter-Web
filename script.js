 let video= document.getElementById("video");
navigator.mediaDevices.getUserMedia({video:true})
.then(function(stream){
    video.srcObject=stream;
})
.catch(function(wrong){
    console.log("Error Occurs")
    alert("There is an Error")
})
document.getElementById("video")
function setFilter(filterValue) {
  video.style.filter = filterValue;

}
