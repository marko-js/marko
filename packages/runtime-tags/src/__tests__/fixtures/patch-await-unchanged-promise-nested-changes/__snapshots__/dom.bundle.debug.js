// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content2__value = /*@__PURE__*/ _closure_get("value/5", ($scope) => _text($scope["#text/0"], $scope._.value));
const $await_content2__setup = $await_content2__value;
const $await_content2__$params = ($scope, label) => _text($scope["#text/1"], label);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span><!> <!></span>", "D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#0", "input_label/4", ($scope) => $await_content__await_promise($scope, resolveAfter($scope._.input_label, 1)));
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content2($scope);
};
const $await_content__value = /*@__PURE__*/ _const("value");
const $await_content__$params = $await_content__value;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, resolveAfter(1, 1));
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
