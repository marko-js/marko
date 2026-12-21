// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "waiting");
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/5", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $try_content__input_label__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect/input_label#0", /*@__PURE__*/ _global_or(1, _script_patch(_filled_id("__tests__/template.marko/effect/input_label#0 ^input_label"), ($scope) => console.log(_debug_global_read($scope.$global, "brand"), $scope._.input_label))), "brand");
const $try_content__input_label__$global_brand = $try_content__input_label__$global_brand__script;
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/5", $try_content__input_label__$global_brand);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_pending#2", "input_pending/6", ($scope) => $try_content__await_promise($scope, $scope._.input_pending));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_pending($scope, input.pending);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label, $await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
