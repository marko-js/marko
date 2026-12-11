// template.marko
const $template = "";
const $walks = "";
function $portal_cleanup($scope) {
	const el = document.body;
	_portal_style_remove(el, "color: red");
}
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	_portal_style_remove(el, "color: blue");
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_style_add(document.body, "color: red");
	_portal_cleanup($scope, $portal_cleanup2);
	_portal_style_add(document.body, "color: blue");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
