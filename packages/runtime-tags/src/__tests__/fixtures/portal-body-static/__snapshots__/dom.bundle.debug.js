// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><p>content</p></main><footer>end</footer></body></html>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("has-banner");
}
const $portal = /*@__PURE__*/ _portal("<div class=banner>Hello</div>");
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "has-banner");
	$portal($scope, document.body);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
