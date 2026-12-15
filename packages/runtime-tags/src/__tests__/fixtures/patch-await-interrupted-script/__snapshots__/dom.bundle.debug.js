// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "waiting");
const $await_content__input_label__script = _script_patch("__tests__/template.marko_2_input_label#0:3 ^^input_label", ($scope) => console.log("inside", $scope._._.input_label));
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/5", $await_content__input_label__script, "__tests__/template.marko_2_input_label#0:3/subscribe", ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $await_content = /*@__PURE__*/ _await_content("#text/0", 0, 0, $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get("input_pending/6", ($scope) => $try_content__await_promise($scope, $scope._.input_pending), "__tests__/template.marko_1_input_pending#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label__script = _script_patch("__tests__/template.marko_0_input_label#3 input_label", ($scope) => console.log("outside", $scope.input_label));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_label__closure($scope);
	$input_label__script($scope);
});
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_pending($scope, input.pending);
};
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
