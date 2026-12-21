// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#2", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => _text($scope["#text/1"], $scope._.input_label)));
const $if_content__setup__$global_n = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_n#1", ($scope) => _attr($scope["#style/0"], "nonce", $scope.$global.n), "n");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__setup__$global_n($scope);
};
const $if = /*@__PURE__*/ _if("#main/0", "<style>.a { color: red }</style><p class=a> </p>", " bD ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
