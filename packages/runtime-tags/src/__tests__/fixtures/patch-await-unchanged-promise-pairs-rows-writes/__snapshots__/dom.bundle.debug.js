// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#0", "input_label/4", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span><!> <!></span>", "D%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__setup = $await_content;
const $for_content__$params = ($scope, i) => $for_content__await_promise($scope, resolveAfter(i, 1));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [[1, 2]]);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
