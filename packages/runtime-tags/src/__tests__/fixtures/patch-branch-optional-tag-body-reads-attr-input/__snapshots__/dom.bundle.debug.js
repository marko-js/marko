// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputwrapasidenull_content__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_a#1", "input_a/8", ($scope) => _text($scope["#text/0"], $scope._._.input_a), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_a#7", 0);
const $inputwrapasidenull_content__setup = $inputwrapasidenull_content__input_a;
const $inputwrapasidenull_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<span> </span>", "D ", $inputwrapasidenull_content__setup);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwrapasidenull_content);
const $if_content__input_wrap__OR__input_a__OR__input_b = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_wrap+input_a+input_b#6", 1, ($scope) => $if_content__dynamicTag($scope, $scope._.input_wrap ? "aside" : null, ($_) => ({ title: $scope._.input_a + $scope._.input_b })), 2);
const $if_content__input_wrap = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_wrap#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_wrap__OR__input_a__OR__input_b));
const $if_content__setup = ($scope) => {
	$if_content__input_wrap._($scope);
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_wrap__OR__input_a__OR__input_b));
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_b#5", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_wrap__OR__input_a__OR__input_b));
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_wrap($scope, input.wrap);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $input_wrap = /*@__PURE__*/ _const("input_wrap", $if_content__input_wrap);
const $input_a__closure = /*@__PURE__*/ _closure($inputwrapasidenull_content__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => {
	$if_content__input_a($scope);
	$input_a__closure($scope);
});
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
