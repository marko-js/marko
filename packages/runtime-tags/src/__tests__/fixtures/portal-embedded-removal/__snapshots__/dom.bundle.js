// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("embed-open");
	el.removeAttribute("data-embed");
	_portal_style_remove(el, "--embed: 1");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
