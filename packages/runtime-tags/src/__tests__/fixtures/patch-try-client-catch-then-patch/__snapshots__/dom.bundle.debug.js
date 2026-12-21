// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
function boom() {
	throw new Error("boom");
}
const $try_content__input_message = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_message#3", "input_message/7", ($scope) => _text($scope["#text/0"], $scope._.input_message));
const $try_content__setup = ($scope) => {
	$try_content__input_message($scope);
	$try_content__count($scope);
};
const $try_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#4", "count/8", ($scope) => _text($scope["#text/1"], $scope._.count === 1 ? boom() : ""));
const $catch_content__input_message = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_message#2", "input_message/7", ($scope) => _text($scope["#text/1"], $scope._.input_message), 0, "__tests__/template.marko/subscribers/input_message#6", 0);
const $catch_content__setup = $catch_content__input_message;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b><!> <!></b>", "D%c%", $catch_content__setup, $catch_content__$params);
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/6", ($scope) => {
	_text($scope["#text/2"], $scope.count);
	$count__closure($scope);
}));
const $try = /*@__PURE__*/ _try("#text/0", "<em><!><!></em>", "D%b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_message($scope, input.message);
const $input_message__closure = /*@__PURE__*/ _closure($catch_content__input_message, $try_content__input_message);
const $input_message = /*@__PURE__*/ _const("input_message", $input_message__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
