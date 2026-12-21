// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b>oops</b>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span>ok</span>");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#0", "input_fail/4", ($scope) => $try_content__await_promise($scope, $scope._._.input_fail ? rejectAfter(new Error("nope"), 1) : resolveAfter(1, 1)), ($scope) => $scope._._);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$await_content2($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0");
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, resolveAfter(1, 1));
}
const $input = ($scope, input) => $input_fail($scope, input.fail);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
