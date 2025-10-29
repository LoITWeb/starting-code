function mobileNav() {
	const navBtn = document.querySelector('.mobile-nav-btn');
	const nav = document.querySelector('.mobile-nav');
	const menuIcon = document.querySelector('.nav-icon');
	const navLinks = document.querySelectorAll('.mobile-nav a');

	if (!navBtn || !nav) return;

	let scrollY = 0;

	function lockScroll() {
		scrollY = window.scrollY;
		const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
		document.body.style.cssText = `
			position: fixed;
			top: -${scrollY}px;
			left: 0;
			right: 0;
			width: 100%;
			padding-right: ${scrollBarWidth}px;
			overflow: hidden;
		`;
	}

	function unlockScroll() {
		document.body.style.cssText = '';
		window.scrollTo(0, scrollY);
	}

	function toggleMenu() {
		const isOpen = nav.classList.toggle('mobile-nav--open');
		menuIcon.classList.toggle('nav-icon--active');

		if (isOpen) {
			lockScroll();
		} else {
			unlockScroll();
		}
	}

	function closeMenu() {
		nav.classList.remove('mobile-nav--open');
		menuIcon.classList.remove('nav-icon--active');
		unlockScroll();
	}

	navBtn.addEventListener('click', toggleMenu);

	navLinks.forEach(link => {
		link.addEventListener('click', closeMenu);
	});

	document.addEventListener('click', (e) => {
		if (
			nav.classList.contains('mobile-nav--open') &&
			!nav.contains(e.target) &&
			!navBtn.contains(e.target)
		) {
			closeMenu();
		}
	});
}

mobileNav();