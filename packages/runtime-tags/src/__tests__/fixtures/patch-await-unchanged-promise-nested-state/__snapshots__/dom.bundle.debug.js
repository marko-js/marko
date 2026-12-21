// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/5", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content2__setup = $await_content2__input_label;
const $await_content2__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b><!> <!></b>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__p = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/p#0", "p/6", ($scope) => $await_content__await_promise($scope, $scope._.p));
const $await_content__setup = ($scope) => {
	$await_content__p($scope);
	$await_content2($scope);
};
const $p__closure = /*@__PURE__*/ _closure($await_content__p);
const $p = _fill_resume("__tests__/template.marko/fill/p#2", /*@__PURE__*/ _fill_let("p/4", $p__closure));
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0");
function $setup($scope) {
	$await_content($scope);
	$p($scope, Promise.resolve("x"));
	$await_promise($scope, resolveAfter(1, 1));
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
