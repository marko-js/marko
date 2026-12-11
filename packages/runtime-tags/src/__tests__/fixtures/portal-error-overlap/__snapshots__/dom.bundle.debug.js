// template.marko
const $template = "<html lang=en><head><title>x</title></head><body></body></html>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("dup");
}
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("dup");
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "dup");
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "dup");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
