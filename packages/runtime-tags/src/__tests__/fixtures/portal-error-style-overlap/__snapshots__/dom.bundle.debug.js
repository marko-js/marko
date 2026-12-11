// template.marko
const $template = "";
const $walks = "";
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => {
	_portal_style_resume($scope, 0, _portal_el("body"), "color: red");
});
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => {
	_portal_style_resume($scope, 1, _portal_el("body"), "color: blue");
});
function $setup($scope) {
	_portal_style($scope, 0, _portal_el("body"), "color: red");
	_portal_style($scope, 1, _portal_el("body"), "color: blue");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
