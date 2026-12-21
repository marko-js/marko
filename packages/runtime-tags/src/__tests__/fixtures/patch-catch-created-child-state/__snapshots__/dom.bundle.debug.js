// tags/child.marko
const $template$1 = "<span><!> <!></span>";
const $walks$1 = "D%c%l";
const $setup$1 = ($_) => {};
const $input_message = ($scope, input_message) => _text($scope["#text/0"], input_message);
const $input_count = ($scope, input_count) => _text($scope["#text/1"], input_count);
const $input$1 = ($scope, input) => {
	$input_message($scope, input.message);
	$input_count($scope, input.count);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#4", "count/10", ($scope) => $input_count($scope["#childScope/0"], $scope._.count));
const $catch_content__setup = $catch_content__count;
const $catch_content__$params = ($scope, err) => $input_message($scope["#childScope/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $catch_content__setup, $catch_content__$params);
const $try_content__input_fail__OR__input_msg = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_fail+input_msg#7", 1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_msg) : $scope._.input_msg));
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#1", "input_fail/8", $try_content__input_fail__OR__input_msg);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_msg($scope);
};
const $try_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#2", "input_msg/9", $try_content__input_fail__OR__input_msg);
const $count__closure = /*@__PURE__*/ _closure($catch_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/7", ($scope) => {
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
	$input_fail($scope, input.fail);
	$input_msg($scope, input.msg);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($try_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
