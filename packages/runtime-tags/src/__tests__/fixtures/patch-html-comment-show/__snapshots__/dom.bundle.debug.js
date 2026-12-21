// template.marko
const $template = "<!----><p> </p><!><button>+</button>";
const $walks = " bD l%b b";
const $input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+count#2", 9, ($scope) => _text($scope["#comment/0"], `${_to_text($scope.input_label)} ${_to_text($scope.count)}`));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/8", $input_label__OR__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/3"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/1"], $scope.input_label);
	$input_label__OR__count($scope);
});
const $show = /*@__PURE__*/ _show("#text/2");
const $input_on = $show;
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_on($scope, input.on);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
