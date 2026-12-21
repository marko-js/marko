// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => _attr($scope["#x-probe/0"], "data-label", $scope._.input_label)));
const $if_content__n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/1", ($scope) => _attr($scope["#x-probe/0"], "data-n", $scope.n)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#x-probe/0"], "click", function() {
	$if_content__n($scope, +$scope.n + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__n($scope, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#main/0", "<x-probe></x-probe>", " ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
