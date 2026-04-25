const h1 = document.querySelector(`h1`)
const h2 = document.querySelector(`h2`)
const UZbtn=document.querySelector(`.UZ`)
const ENbtn = document.querySelector(`.EN`)
const RUbtn = document.querySelector(`.RU`)

ENbtn.addEventListener("click",()=>{
	h1.textContent="Hello! World"
	h2.textContent="Welcome to my website"
})

UZbtn.addEventListener("click", () => {
	h1.textContent = "Salom dunyo"
	h2.textContent = "Mening saytimga xush kelibsiz"
})

const Addbtn = document.querySelector(`.Add`)
const Deletebtn = document.querySelector(`.Delete`)

const div = document.querySelector(`div`)
Addbtn.addEventListener(`click`, () => {
	div.innerHTML=`
		<h3>Nodir</h3>
		<h4>Shodyor</h4>
	`
})
Deletebtn.addEventListener(`click`, () => {
	div.innerHTML=""
})