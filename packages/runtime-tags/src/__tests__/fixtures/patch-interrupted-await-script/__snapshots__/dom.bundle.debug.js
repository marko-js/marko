// template.marko
const $template = "<output></output><!><!>";
const $walks = " b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "waiting");
const $await_content__input_label__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label#2 ^^input_label"), ($scope) => _debug_el_read($scope._._["#output/0"]).textContent = $scope._._.input_label);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/6", ($scope) => {
	_text($scope["#text/0"], $scope._._.input_label);
	$await_content__input_label__script($scope);
}, ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_pending#1", "input_pending/7", ($scope) => $try_content__await_promise($scope, $scope._.input_pending));
const $try_content__setup = ($scope) => {
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label#0 input_label"), ($scope) => console.log("outside", $scope.input_label));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_label__closure($scope);
	$input_label__script($scope);
});
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_pending($scope, input.pending);
};
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
