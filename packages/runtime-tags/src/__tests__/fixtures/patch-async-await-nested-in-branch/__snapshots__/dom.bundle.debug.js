// template.marko
const $template = "<main><!><button>interactive</button></main>";
const $walks = "D%b l";
const $await_content2__outer = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/outer#2", "outer/9", ($scope) => _text($scope["#text/0"], $scope._.outer));
const $await_content2__setup = $await_content2__outer;
const $await_content2__$params = ($scope, inner) => _text($scope["#text/1"], inner);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<em><!>:<!></em>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_inner#1", "input_inner/8", ($scope) => $await_content__await_promise($scope, $scope._._.input_inner), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_inner#6", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__outer__closure = /*@__PURE__*/ _closure($await_content2__outer);
const $await_content__outer = /*@__PURE__*/ _const("outer", $await_content__outer__closure);
const $await_content__$params = $await_content__outer;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_outer = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_outer#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_outer)));
const $if_content__setup = ($scope) => {
	$if_content__input_outer._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {}));
const $setup = $setup__script;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_outer($scope, input.outer);
	$input_inner($scope, input.inner);
};
const $input_outer = /*@__PURE__*/ _const("input_outer", $if_content__input_outer);
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
