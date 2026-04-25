const lightbtn=document.querySelector(".btnlight")
const darkbtn = document.querySelector(".btndark")

lightbtn.addEventListener("click",()=>{
	document.body.classList.remove("dark")
})

darkbtn.addEventListener("click",()=>{
	document.body.classList.add("dark")
})

const qizill = document.querySelector(".qizil")
const sariqq = document.querySelector(".sariq")
const yashill = document.querySelector(".yashil")

qizill.addEventListener("click",()=>{
	qizill.classList.add("red")
	sariqq.classList.remove("yellow")
	yashill.classList.remove("green")
})
sariqq.addEventListener("click", () => {
	sariqq.classList.add("yellow")
	qizill.classList.remove("red")
	yashill.classList.remove("green")
})
yashill.addEventListener("click", () => {
	yashill.classList.add("green")
	qizill.classList.remove("red")
	sariqq.classList.remove("yellow")
})

const h1 =document.querySelector("h1")
const btnh1 = document.querySelector(".style1")
btnh1.addEventListener("click",()=>{
	h1.classList.toggle("aqua")
})


// ==============


const lists=document.querySelectorAll("li")
lists.forEach(element => {
	element.addEventListener("click",()=>{
		element.classList.toggle("chiziq")
	})
});