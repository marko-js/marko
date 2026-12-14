// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("embed-open");
	el.removeAttribute("data-embed");
	el.style.removeProperty("--embed");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
