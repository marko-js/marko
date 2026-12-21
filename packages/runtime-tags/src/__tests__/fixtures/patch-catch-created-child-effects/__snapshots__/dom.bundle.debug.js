// tags/child.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup__script$1 = _script("__tests__/tags/child.marko/effect#3", ($scope) => console.log("setup"));
const $setup$1 = $setup__script$1;
const $input_message__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_message#2 input_message"), ($scope) => console.log("message", $scope.input_message));
const $input_message = /*@__PURE__*/ _const("input_message", ($scope) => {
	_text($scope["#text/0"], $scope.input_message);
	$input_message__script($scope);
});
const $input_label__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_label#1 input_label"), ($scope) => console.log("label", $scope.input_label));
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__script);
const $input_count__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_count#0 input_count"), ($scope) => console.log("count", $scope.input_count));
const $input_count = /*@__PURE__*/ _const("input_count", $input_count__script);
const $input$1 = ($scope, input) => {
	$input_message($scope, input.message);
	$input_label($scope, input.label);
	$input_count($scope, input.count);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "D l", $setup$1, $input$1);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_msg__OR__input_fail = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_msg+input_fail#9", 1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_msg) : $scope._.input_msg));
const $try_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#4", "input_msg/8", $try_content__input_msg__OR__input_fail);
const $try_content__setup = ($scope) => {
	$try_content__input_msg($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#5", "input_fail/9", $try_content__input_msg__OR__input_fail);
const $catch_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#2", "input_msg/8", ($scope) => $input_label($scope["#childScope/0"], $scope._.input_msg), 0, "__tests__/template.marko/subscribers/input_msg#7", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_msg($scope);
	$catch_content__count($scope);
	$setup$1($scope["#childScope/0"]);
};
const $catch_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#3", "count/10", ($scope) => $input_count($scope["#childScope/0"], $scope._.count));
const $catch_content__$params = ($scope, err) => $input_message($scope["#childScope/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $catch_content__setup, $catch_content__$params);
const $count__closure = /*@__PURE__*/ _closure($catch_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#6", /*@__PURE__*/ _fill_let("count/7", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$count__closure($scope);
}));
const $try = /*@__PURE__*/ _try("#text/2", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_msg($scope, input.msg);
	$input_fail($scope, input.fail);
};
const $input_msg__closure = /*@__PURE__*/ _closure($catch_content__input_msg, $try_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
