  const body = document.querySelector('body')
	const lightBtn = document.getElementById('btn-light')
	const darcBtn = document.getElementById('btn-dark')
	const logo = document.querySelector('.logo')
	const modeLocal = localStorage.getItem('mode')

	if (modeLocal) {
		body.classList.add('dark')
		darcBtn.classList.toggle('hidden')
		lightBtn.classList.toggle('hidden')
		logo.classList.toggle('logo-img')
	}

const toggoleModeBtn = () =>{
	lightBtn.classList.toggle('hidden')
	darcBtn.classList.toggle('hidden')
	body.classList.toggle('dark')
	logo.classList.toggle('logo-img')

}

lightBtn.addEventListener('click', () => {
	toggoleModeBtn()
	localStorage.setItem('mode', '')

})
darcBtn.addEventListener('click', () => {
	toggoleModeBtn()
	localStorage.setItem('mode', 'dark')
})