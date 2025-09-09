//your JS code here. If required.
const boxes=document.querySelector(".container")
for(i=0;i<800;i++){
	const small=document.createElement("div")
	small.className="square"
	small.addEventListener("mouseover",(e)=>{
		e.target.style.background="#"+Math.floor(Math.random()*225*225*225).toString(16)
	
	setTimeout(()=>{
		e.target.style.background="black"
	},1000)})
	boxes.appendChild(small)
	
	
}