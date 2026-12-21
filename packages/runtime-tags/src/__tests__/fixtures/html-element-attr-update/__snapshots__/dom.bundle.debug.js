// template.marko
const $template = "<html><head><title>t</title></head><body><button> </button></body></html>";
const $walks = " DbD D n";
const $theme = /*@__PURE__*/ _let("theme/3", ($scope) => {
	_attr_class($scope["#html/0"], $scope.theme);
	_text($scope["#text/2"], $scope.theme);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$theme($scope, "dark");
}));
function $setup($scope) {
	$theme($scope, "light");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
