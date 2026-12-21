// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const p = Promise.resolve("v");
const $await_content__v__OR__twice__script = _script_patch(_filled_id("__tests__/template.marko/effect/v+twice#0 twice"), ($scope) => console.log("effect", $scope.v, $scope.twice));
const $await_content__v__OR__twice = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/v+twice#3", 3, $await_content__v__OR__twice__script);
const $await_content__twice = /*@__PURE__*/ _const("twice", $await_content__v__OR__twice);
const $await_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_n#1", "input_n/4", ($scope) => $await_content__twice($scope, $scope._.input_n * 2));
const $await_content__setup = $await_content__input_n;
const $await_content__v = /*@__PURE__*/ _const("v", $await_content__v__OR__twice);
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", 0, 0, $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, p);
}
const $input = ($scope, input) => $input_n($scope, input.n);
const $input_n__closure = /*@__PURE__*/ _closure($await_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
