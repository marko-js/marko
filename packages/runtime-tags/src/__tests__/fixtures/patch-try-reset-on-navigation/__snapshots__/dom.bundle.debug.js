// template.marko
const $template = "<button class=page> </button><!><!>";
const $walks = " D l%c";
function fail(message) {
	throw new Error(message);
}
const $catch_content__edits = /*@__PURE__*/ _fill("__tests__/template.marko/fill/edits#9", /*@__PURE__*/ _fill_let("edits/6", ($scope) => _text($scope["#text/2"], $scope.edits)));
const $catch_content__setup__script = _script("__tests__/template.marko/effect#5", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content__edits($scope, +$scope.edits + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__edits($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content__$params = ($scope, error) => _text($scope["#text/1"], error?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#4", "<button class=edit><!>:<!></button>", " D%c%", $catch_content__setup, $catch_content__$params);
const $try_content__input_error__OR__input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_error+input_label+count#8", 1, ($scope) => _text($scope["#text/0"], $scope._.input_error ? fail($scope._.input_error) : $scope._.count === 1 ? fail("client") : $scope._.input_label), 2);
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#1", "input_error/8", $try_content__input_error__OR__input_label__OR__count);
const $try_content__setup = ($scope) => {
	$try_content__input_error($scope);
	$try_content__input_label($scope);
	$try_content__count($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/9", $try_content__input_error__OR__input_label__OR__count);
const $try_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#3", "count/10", $try_content__input_error__OR__input_label__OR__count);
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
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
	$input_error($scope, input.error);
	$input_label($scope, input.label);
};
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
