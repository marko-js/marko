// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, 0, 1);
const $input_tag__OR__input_v = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_tag+input_v#0", 5, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => [{ title: $scope.input_v }]));
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__input_v);
const $input_v = /*@__PURE__*/ _const("input_v", $input_tag__OR__input_v);
const $input = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_v($scope, input.v);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
