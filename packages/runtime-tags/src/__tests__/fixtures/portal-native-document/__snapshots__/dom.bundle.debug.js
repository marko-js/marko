// template.marko
const $template = "<html><head></head><body><button>toggle</button></body></html>";
const $walks = "Db D m";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("extra");
	el.style.removeProperty("--x");
}
const $open = /*@__PURE__*/ _let("open/3", ($scope) => {
	_attr_class($scope["#body/0"], $scope.open ? "light" : "dark");
	_attr_style($scope["#body/0"], $scope.open ? "color:red" : "color:blue");
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "extra");
	_portal_style_add(document.body, "--x", "1");
	$open($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
