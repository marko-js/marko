// template.marko
const $template = "<div id=a></div>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = $scope["Portal:0"] || _portal_query("#a");
	if (el) {
		_attr_class_names(el, "foo bar", 0);
	}
}
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_with($scope, "#a", (el) => _debug_portal_class_add(el, "foo bar"), 0);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);
