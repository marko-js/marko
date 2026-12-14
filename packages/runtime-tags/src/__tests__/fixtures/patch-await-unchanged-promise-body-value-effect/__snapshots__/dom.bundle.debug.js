// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const p = Promise.resolve("v");
const $await_content__v__OR__twice__script = _script_patch("__tests__/template.marko_1_v#1_twice#2 twice", ($scope) => console.log("effect", $scope.v, $scope.twice));
const $await_content__v__OR__twice = /*@__PURE__*/ _or(3, $await_content__v__OR__twice__script, "__tests__/template.marko_1_v#1_twice#2/setup");
const $await_content__twice = /*@__PURE__*/ _const("twice", $await_content__v__OR__twice);
const $await_content__input_n = /*@__PURE__*/ _closure_get("input_n/4", ($scope) => $await_content__twice($scope, $scope._.input_n * 2), "__tests__/template.marko_1_input_n#0:3/subscribe");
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
