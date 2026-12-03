(function () {
	'use strict';

	// Menu na telefonie
	var toggle = document.querySelector('[data-nav-toggle]');
	var nav = document.getElementById('nav');
	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			var open = nav.classList.toggle('is-open');
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		});
		nav.addEventListener('click', function (e) {
			if (e.target.closest('a')) {
				nav.classList.remove('is-open');
				toggle.setAttribute('aria-expanded', 'false');
			}
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && nav.classList.contains('is-open')) {
				nav.classList.remove('is-open');
				toggle.setAttribute('aria-expanded', 'false');
				toggle.focus();
			}
		});
	}

	// Filtr realizacji
	var grid = document.querySelector('[data-grid]');
	var chips = document.querySelectorAll('[data-filter]');
	if (grid && chips.length) {
		chips.forEach(function (chip) {
			chip.addEventListener('click', function () {
				var f = chip.getAttribute('data-filter');
				chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
				grid.querySelectorAll('.card').forEach(function (card) {
					card.hidden = !!f && card.getAttribute('data-rodzaj') !== f;
				});
			});
		});
	}

	// Po wysłaniu formularza przenieś uwagę na komunikat
	var alertBox = document.querySelector('[data-alert]');
	if (alertBox) { alertBox.focus({ preventScroll: true }); }

	// Własne komunikaty walidacji po polsku
	var form = document.querySelector('form.form');
	if (form) {
		form.addEventListener('invalid', function (e) {
			var el = e.target;
			if (el.validity.valueMissing) {
				el.setCustomValidity(el.type === 'checkbox' ? 'Zaznacz zgodę, żeby wysłać wiadomość.' : 'Uzupełnij to pole.');
			} else if (el.validity.typeMismatch && el.type === 'email') {
				el.setCustomValidity('Wpisz poprawny adres e-mail.');
			} else if (el.validity.tooShort) {
				el.setCustomValidity('Wiadomość jest za krótka (minimum 10 znaków).');
			}
		}, true);
		form.addEventListener('input', function (e) { e.target.setCustomValidity(''); });
		form.addEventListener('change', function (e) { e.target.setCustomValidity(''); });
	}
})();
