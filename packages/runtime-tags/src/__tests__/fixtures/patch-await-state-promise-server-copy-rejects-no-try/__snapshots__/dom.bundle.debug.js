// template.marko
const $template = "<!><!><b> </b>";
const $walks = "b%bD l";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#0", "input_label/7", ($scope) => _text($scope["#text/1"], $scope._.input_label));
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $p = _fill_resume("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/6", ($scope) => $await_promise($scope, $scope.p)));
const $input_promise = $p;
const $setup = $await_content;
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/1"], $scope.input_label);
	$input_label__closure($scope);
});
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
