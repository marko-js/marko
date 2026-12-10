// tags/shows-sum.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_a = /*@__PURE__*/ _closure_get("input_a/5", ($scope) => _text($scope["#text/1"], $scope._._.input_a), "__tests__/tags/shows-sum.marko_2_input_a#0:3/subscribe", ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__input_a($scope);
	$await_content__i($scope);
};
const $await_content__i__OR__sum = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/0"], $scope.sum + $scope._.i), "__tests__/tags/shows-sum.marko_2_i#1:3_sum#3/setup");
const $await_content__i = /*@__PURE__*/ _closure_get("i/7", $await_content__i__OR__sum);
const $await_content__sum = /*@__PURE__*/ _const("sum", $await_content__i__OR__sum);
const $await_content__$params = $await_content__sum;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span><!> <!></span>", "D%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => $for_content__await_promise($scope, resolveAfter($scope._.input_a + $scope._.input_b, 1)), "__tests__/tags/shows-sum.marko_1_input_a#0:3_input_b#0:4/setup");
const $for_content__input_a = /*@__PURE__*/ _for_closure("#text/0", $for_content__input_a__OR__input_b, 5);
const $for_content__setup = ($scope) => {
	$for_content__input_a._($scope);
	$for_content__input_b._($scope);
	$await_content($scope);
};
const $for_content__input_b = /*@__PURE__*/ _for_closure("#text/0", $for_content__input_a__OR__input_b, 6);
const $for_content__i = /*@__PURE__*/ _const("i");
const $for_content__$params = $for_content__i;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
function $setup$1($scope) {
	$for($scope, [[1, 2]]);
}
const $input$1 = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $input_a__closure = /*@__PURE__*/ _closure($await_content__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", ($scope) => {
	$for_content__input_a($scope);
	$input_a__closure($scope);
});
const $input_b = /*@__PURE__*/ _const("input_b", $for_content__input_b);
var shows_sum_default = /*@__PURE__*/ _template("__tests__/tags/shows-sum.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c");
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_a($scope["#childScope/1"], 1);
	$input_b($scope["#childScope/1"], 2);
}
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
