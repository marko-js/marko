// template.marko
const $template = "<!><p> </p><!><button> </button>";
const $walks = "bD l%b D l";
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#8/fill", "count/8", ($scope) => _text($scope["#text/3"], $scope.count));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $show = /*@__PURE__*/ _show("#text/1");
const $input_on = $show;
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
