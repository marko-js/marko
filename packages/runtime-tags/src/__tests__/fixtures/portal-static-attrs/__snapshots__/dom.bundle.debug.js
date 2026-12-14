// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><p>content</p></main></body></html>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = document.documentElement;
	el.classList.remove("dark");
	el.removeAttribute("data-theme");
}
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("a");
	_portal_style_remove(el, "--x:10px");
	el.removeAttribute("data-page");
}
function $portal_cleanup3($scope) {
	const el = document.body;
	el.classList.remove("b");
}
function $setup($scope) {
	_portal_claim(document.documentElement);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.documentElement, "dark");
	_debug_portal_attr_add(document.documentElement, "data-theme", "dark");
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "a");
	_portal_style_add(document.body, "--x:10px");
	_debug_portal_attr_add(document.body, "data-page", "home");
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup3);
	_debug_portal_class_add(document.body, "b");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
