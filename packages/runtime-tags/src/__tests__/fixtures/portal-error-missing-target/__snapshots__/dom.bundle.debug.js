// template.marko
const $template = "";
const $walks = "";
function $portal_cleanup($scope) {
	const el = $scope["Portal:0"] || _portal_query("#does-not-exist");
	if (el) {
		el.classList.remove("dark");
	}
}
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_with($scope, "#does-not-exist", (el) => _debug_portal_class_add(el, "dark"), 0);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", "", "", $setup);
