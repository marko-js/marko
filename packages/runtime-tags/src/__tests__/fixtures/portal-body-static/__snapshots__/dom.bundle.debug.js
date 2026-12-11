// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><p>content</p></main><footer>end</footer></body></html>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("has-banner");
}
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal = /*@__PURE__*/ _portal("#portal/1", "<div class=banner>Hello</div>");
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "has-banner");
	$portal($scope, document.body);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
