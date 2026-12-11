// template.marko
const $template = "";
const $walks = "";
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-theme");
}
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-theme");
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_attr_add(document.body, "data-theme", "dark");
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_attr_add(document.body, "data-theme", "light");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
