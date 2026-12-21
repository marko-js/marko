// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#5", "waiting");
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#4", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $if_content__input_label__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label#2 ^^input_label"), ($scope) => console.log($scope._._.input_label));
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/7", $if_content__input_label__script, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#8", 0);
const $if_content__setup = $if_content__input_label;
const $try_content__if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#0", "input_show/6", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1));
const $try_content__setup = ($scope) => {
	$try_content__input_show($scope);
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<p> </p>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1");
const $try_content__input_pending = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_pending#1", "input_pending/8", ($scope) => $try_content__await_promise($scope, $scope._.input_pending));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_pending($scope, input.pending);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label, $await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
