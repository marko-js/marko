// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><p>content</p></main><footer>end</footer></body></html>";
const $walks = "b";
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("body", 1), (e) => e.classList.remove("has-banner"));
});
const $portal = /*@__PURE__*/ _portal("#portal/1", "<div class=banner>Hello</div>");
function $setup($scope) {
	_portal_class_item($scope, 0, _portal_el("body", 1), "has-banner", 1);
	$portal($scope, _portal_el("body", 1));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
