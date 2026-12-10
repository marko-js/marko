// template.marko
const $template = "<html lang=en><head><title>x</title></head><body></body></html>";
const $walks = "b";
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("body"), (e) => e.classList.remove("dup"));
});
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => {
	_portal_seed($scope, 1, _portal_el("body"), (e) => e.classList.remove("dup"));
});
function $setup($scope) {
	_portal_class_item($scope, 0, _portal_el("body"), "dup", 1);
	_portal_class_item($scope, 1, _portal_el("body"), "dup", 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
