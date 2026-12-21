// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const ITEMS = [1];
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#0", "input_label/5", ($scope) => _text($scope["#text/2"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__i($scope);
};
const $await_content__i = /*@__PURE__*/ _closure_get("i/7", ($scope) => _text($scope["#text/1"], $scope._.i));
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!> <!> <!></b>", "D%c%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__p = /*@__PURE__*/ _register("__tests__/template.marko/setup/p#3", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__await_promise($scope, $scope._.p), 6));
const $for_content__setup = ($scope) => {
	$for_content__p._($scope);
	$await_content($scope);
};
const $for_content__i = /*@__PURE__*/ _const("i");
const $for_content__$params = $for_content__i;
const $p = _fill_resume("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/4", $for_content__p));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$p($scope, Promise.resolve("x"));
	$for($scope, [ITEMS]);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
