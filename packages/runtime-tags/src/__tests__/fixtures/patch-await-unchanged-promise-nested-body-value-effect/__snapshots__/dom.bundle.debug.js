// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const p = Promise.resolve("v");
const q = Promise.resolve("w");
const $await_content2__v__OR__w__OR__twice__script = _script_patch(_filled_id("__tests__/template.marko/effect/v+w+twice#0 twice"), ($scope) => console.log("effect", $scope._.v, $scope.w, $scope.twice));
const $await_content2__v__OR__w__OR__twice = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/v+w+twice#4", 3, $await_content2__v__OR__w__OR__twice__script, 2);
const $await_content2__twice = /*@__PURE__*/ _const("twice", $await_content2__v__OR__w__OR__twice);
const $await_content2__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_n#1", "input_n/4", ($scope) => $await_content2__twice($scope, $scope._._.input_n * 2), ($scope) => $scope._._);
const $await_content2__setup = ($scope) => {
	$await_content2__input_n($scope);
	$await_content2__v($scope);
};
const $await_content2__v = /*@__PURE__*/ _closure_get("v/5", $await_content2__v__OR__w__OR__twice);
const $await_content2__w = /*@__PURE__*/ _const("w", $await_content2__v__OR__w__OR__twice);
const $await_content2__$params = $await_content2__w;
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", 0, 0, $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__setup = ($scope) => {
	$await_content2($scope);
	$await_content__await_promise($scope, q);
};
const $await_content__v = /*@__PURE__*/ _const("v");
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, p);
}
const $input = ($scope, input) => $input_n($scope, input.n);
const $input_n__closure = /*@__PURE__*/ _closure($await_content2__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
