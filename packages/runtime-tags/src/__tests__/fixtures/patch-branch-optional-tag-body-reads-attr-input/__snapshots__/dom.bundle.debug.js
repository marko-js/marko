// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputwrapasidenull_content__input_a = /*@__PURE__*/ _closure_get("input_a/8", ($scope) => _text($scope["#text/0"], $scope._._.input_a), "__tests__/template.marko_2_input_a#0:5/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_a#5/subscribers", 0);
const $inputwrapasidenull_content__setup = $inputwrapasidenull_content__input_a;
const $inputwrapasidenull_content = /*@__PURE__*/ _content("__tests__/template.marko_2*content", "<span> </span>", "D ", $inputwrapasidenull_content__setup);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwrapasidenull_content);
const $if_content__input_wrap__OR__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => $if_content__dynamicTag($scope, $scope._.input_wrap ? "aside" : null, ($_) => ({ title: $scope._.input_a + $scope._.input_b })), "__tests__/template.marko_1_input_wrap#0:4_input_a#0:5_input_b#0:6/setup", 2);
const $if_content__input_wrap = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_wrap__OR__input_a__OR__input_b, "__tests__/template.marko_1_input_wrap#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_wrap._($scope);
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
};
const $if_content__input_a = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_wrap__OR__input_a__OR__input_b, "__tests__/template.marko_1_input_a#0:5/setup");
const $if_content__input_b = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_wrap__OR__input_a__OR__input_b, "__tests__/template.marko_1_input_b#0:6/setup");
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
