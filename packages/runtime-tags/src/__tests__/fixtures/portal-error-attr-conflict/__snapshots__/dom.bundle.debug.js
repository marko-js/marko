// template.marko
const $template = "";
const $walks = "";
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-theme");
}
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-theme");
}
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_attr_add(document.body, "data-theme", "dark");
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_attr_add(document.body, "data-theme", "light");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
