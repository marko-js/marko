// template.marko
const $template = "<button> </button><div></div>";
const $walks = " D l b";
const $input_label__OR__n = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+n#4", 9, ($scope) => _text($scope["#text/1"], $scope.n + $scope.input_label));
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/8", $input_label__OR__n));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_label__OR__input_other__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label+input_other#0 input_label input_other"), ($scope) => _debug_el_read($scope["#div/2"]).textContent = "script:" + $scope.input_label + $scope.input_other);
const $input_label__OR__input_other = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+input_other#3", 7, $input_label__OR__input_other__script);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_label__OR__n($scope);
	$input_label__OR__input_other($scope);
});
const $input_other = /*@__PURE__*/ _const("input_other", $input_label__OR__input_other);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_other($scope, input.other);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
