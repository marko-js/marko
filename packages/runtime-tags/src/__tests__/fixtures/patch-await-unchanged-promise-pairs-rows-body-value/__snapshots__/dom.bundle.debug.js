// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__v__OR__t__script = _script_patch("__tests__/template.marko_2_v#1_t#3 t", ($scope) => console.log("row", $scope.v, $scope.t));
const $await_content__v__OR__t = /*@__PURE__*/ _or(4, $await_content__v__OR__t__script, "__tests__/template.marko_2_v#1_t#3/setup");
const $await_content__t = /*@__PURE__*/ _const("t", $await_content__v__OR__t);
const $await_content__input_n__OR__v = /*@__PURE__*/ _or(2, ($scope) => $await_content__t($scope, $scope._._.input_n * $scope.v), "__tests__/template.marko_2_input_n#0:3_v#1/setup");
const $await_content__input_n = /*@__PURE__*/ _closure_get("input_n/4", $await_content__input_n__OR__v, "__tests__/template.marko_2_input_n#0:3/subscribe", ($scope) => $scope._._);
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
