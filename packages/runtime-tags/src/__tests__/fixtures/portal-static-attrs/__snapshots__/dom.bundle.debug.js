// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><p>content</p></main></body></html>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = document.documentElement;
	el.classList.remove("dark");
	el.removeAttribute("data-theme");
}
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("a");
	_portal_style_remove(el, "--x:10px");
	el.removeAttribute("data-page");
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	el.classList.remove("b");
}
_script("__tests__/template.marko_0_#portal_resume#2/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.documentElement, "dark");
	_debug_portal_attr_add(document.documentElement, "data-theme", "dark");
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "a");
	_portal_style_add(document.body, "--x:10px");
	_debug_portal_attr_add(document.body, "data-page", "home");
	_portal_cleanup($scope, $portal_cleanup3);
	_debug_portal_class_add(document.body, "b");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
