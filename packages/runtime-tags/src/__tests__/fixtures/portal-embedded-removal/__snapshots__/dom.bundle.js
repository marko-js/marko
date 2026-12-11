// template.marko
_script("a0", ($scope) => {
	_portal_seed($scope, 0, document.body, (e) => e.classList.remove("embed-open"));
	_portal_seed($scope, 1, document.body, (e) => e.removeAttribute("data-embed"));
	_portal_style_resume($scope, 2, document.body, "--embed: 1");
});
