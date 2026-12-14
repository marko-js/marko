// template.marko
const $template = "";
const $walks = "";
function $portal_cleanup($scope) {
	const el = document.body;
	_portal_style_remove(el, "color: red");
}
function $portal_cleanup2($scope) {
	const el = document.body;
	_portal_style_remove(el, "color: blue");
}
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_portal_style_add(document.body, "color: red");
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_portal_style_add(document.body, "color: blue");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
