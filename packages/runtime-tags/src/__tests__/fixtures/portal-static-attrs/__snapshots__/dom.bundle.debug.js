// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><p>content</p></main></body></html>";
const $walks = "b";
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("html"), (e) => e.classList.remove("dark"));
	if ("dark") _portal_seed($scope, 1, _portal_el("html"), (e) => e.removeAttribute("data-theme"));
});
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => {
	_portal_seed($scope, 2, _portal_el("body"), (e) => e.classList.remove("a"));
	_portal_style_resume($scope, 3, _portal_el("body"), "--x:10px");
	if ("home") _portal_seed($scope, 4, _portal_el("body"), (e) => e.removeAttribute("data-page"));
});
_script("__tests__/template.marko_0_#portal_resume#2/portal", ($scope) => {
	_portal_seed($scope, 5, _portal_el("body"), (e) => e.classList.remove("b"));
});
function $setup($scope) {
	_portal_class_item($scope, 0, _portal_el("html"), "dark", 1);
	_portal_attr($scope, 1, _portal_el("html"), "data-theme", "dark");
	_portal_class_item($scope, 2, _portal_el("body"), "a", 1);
	_portal_style($scope, 3, _portal_el("body"), "--x:10px");
	_portal_attr($scope, 4, _portal_el("body"), "data-page", "home");
	_portal_class_item($scope, 5, _portal_el("body"), "b", 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
