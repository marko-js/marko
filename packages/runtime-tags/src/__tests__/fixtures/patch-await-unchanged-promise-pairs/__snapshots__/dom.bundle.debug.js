// template.marko
const $template = "<button>set</button><p> </p><!><!>";
const $walks = " bD l%c";
const $await_content__count__OR__value = /*@__PURE__*/ _or(3, ($scope) => _text($scope["#text/0"], $scope._.count + $scope.value), "__tests__/template.marko_1_count#0:6_value#2/setup");
const $await_content__count = /*@__PURE__*/ _closure_get("count/7", $await_content__count__OR__value, "__tests__/template.marko_1_count#0:6/subscribe");
const $await_content__setup = $await_content__count;
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__count__OR__value);
const $await_content__$params = $await_content__value;
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#6/fill", "count/6", $count__closure);
const $await_content = /*@__PURE__*/ _await_content("#text/2", "<span> </span>", "D ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, 5);
}));
function $setup($scope) {
	$await_content($scope);
	$count($scope, 1);
	$await_promise($scope, resolveAfter(1, 1));
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
