// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function fail() {
	throw new Error("local");
}
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content__$params = ($scope, error) => _text($scope["#text/0"], error?.message);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_label__OR__count = /*@__PURE__*/ _or(2, ($scope) => _text($scope["#text/0"], $scope._.count === 1 ? fail() : $scope._.input_label), "__tests__/template.marko_1_input_label#0:5_count#0:7/setup");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", $try_content__input_label__OR__count, "__tests__/template.marko_1_input_label#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_value($scope);
	$try_content__count($scope);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $try_content__input_value = /*@__PURE__*/ _closure_get("input_value/9", ($scope) => $try_content__await_promise($scope, $scope._.input_value), "__tests__/template.marko_1_input_value#0:6/subscribe");
const $try_content__count = /*@__PURE__*/ _closure_get("count/10", $try_content__input_label__OR__count, "__tests__/template.marko_1_count#0:7/subscribe");
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#7/fill", "count/7", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$count__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/2", "<i> </i><!><!>", "D l%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_value($scope, input.value);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_value__closure = /*@__PURE__*/ _closure($try_content__input_value);
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
