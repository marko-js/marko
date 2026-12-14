// template.marko
const $template = "<!><html><head><title>t</title></head><body><button> </button></body></html>";
const $walks = "b DbD D n";
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#7/fill", "n/7", ($scope) => {
	_attr($scope["#html/0"], "data-n", $scope.n);
	_text($scope["#text/2"], $scope.n);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_theme = ($scope, input_theme) => _attr_class($scope["#html/0"], input_theme);
const $input_page = ($scope, input_page) => _attr($scope["#html/0"], "data-page", input_page);
const $input = ($scope, input) => {
	$input_theme($scope, input.theme);
	$input_page($scope, input.page);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
