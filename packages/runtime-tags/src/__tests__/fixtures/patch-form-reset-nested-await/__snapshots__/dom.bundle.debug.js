// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content2__inner = /*@__PURE__*/ _const("inner", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.inner));
const $await_content2__$params = $await_content2__inner;
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<form method=POST action=/inner><input name=inner></form>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_inner#0", "input_inner/5", ($scope) => $await_content__await_promise($scope, $scope._.input_inner));
const $await_content__setup = ($scope) => {
	$await_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__$params = ($scope, outer) => _text($scope["#text/0"], outer);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_outer = $await_promise;
const $input = ($scope, input) => {
	$input_outer($scope, input.outer);
	$input_inner($scope, input.inner);
};
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
