// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $try_content__value = /*@__PURE__*/ _closure_get("value/6", ($scope) => _text($scope["#text/1"], $scope._.value), "__tests__/template.marko_3_value#2:2/subscribe");
const $try_content__count = /*@__PURE__*/ _fill_let("__tests__/template.marko_3_count#3/fill", "count/3", ($scope) => _text($scope["#text/2"], $scope.count));
const $try_content__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__count($scope, +$scope.count + 1);
}));
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$try_content__count($scope, 0);
	$try_content__setup__script($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<button><!> <!></button>", " D%c%", $try_content__setup);
const $await_content__setup = $await_content__try;
const $await_content__value__closure = /*@__PURE__*/ _closure($try_content__value);
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__value__closure);
const $await_content__$params = $await_content__value;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise), "__tests__/template.marko_1_input_promise#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
