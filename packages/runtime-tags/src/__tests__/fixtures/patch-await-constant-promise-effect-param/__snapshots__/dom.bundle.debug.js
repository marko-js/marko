// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__input_label__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label#0 ^input_label"), ($scope) => {
	document.title = $scope._.input_label;
	document.body.dataset.label = $scope._.input_label;
});
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/4", $await_content__input_label__script);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, Promise.resolve("a"));
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
