// template.marko
const $template = "<div id=a></div>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		_attr_class_names(el, "foo bar", 0);
	}
}
function $setup($scope) {
	_portal_with($scope, "#a", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(el, "foo bar");
	}, 0);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
