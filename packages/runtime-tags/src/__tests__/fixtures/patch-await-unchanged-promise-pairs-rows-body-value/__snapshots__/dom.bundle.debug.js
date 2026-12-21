// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__v__OR__t__script = _script_patch(_filled_id("__tests__/template.marko/effect/v+t#0 t"), ($scope) => console.log("row", $scope.v, $scope.t));
const $await_content__v__OR__t = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/v+t#5", 4, $await_content__v__OR__t__script);
const $await_content__t = /*@__PURE__*/ _const("t", $await_content__v__OR__t);
const $await_content__input_n__OR__v = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_n+v#4", 2, ($scope) => $await_content__t($scope, $scope._._.input_n * $scope.v));
const $await_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_n#1", "input_n/4", $await_content__input_n__OR__v, ($scope) => $scope._._);
const $await_content__setup = $await_content__input_n;
const $await_content__v = /*@__PURE__*/ _const("v", ($scope) => {
	$await_content__input_n__OR__v($scope);
	$await_content__v__OR__t($scope);
});
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", 0, 0, $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__setup = $await_content;
const $for_content__$params = ($scope, i) => $for_content__await_promise($scope, resolveAfter(i, 1));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [[1, 2]]);
}
const $input = ($scope, input) => $input_n($scope, input.n);
const $input_n__closure = /*@__PURE__*/ _closure($await_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
