// template.marko
const $template = "<main><h1> </h1><!></main>";
const $walks = "E l%l";
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#3", "input_promise/7", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $placeholder_content__input_title__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_title#1 ^input_title"), ($scope) => console.log("placeholder shown: " + $scope._.input_title));
const $placeholder_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/6", ($scope) => {
	_text($scope["#text/0"], $scope._.input_title);
	$placeholder_content__input_title__script($scope);
}, 0, "__tests__/template.marko/subscribers/input_title#4", 0);
const $placeholder_content__setup = $placeholder_content__input_title;
const $placeholder_content = _content_resume("__tests__/template.marko/content#0", "<em>loading <!></em>", "Db%", $placeholder_content__setup);
const $input_title__closure = /*@__PURE__*/ _closure($placeholder_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_text($scope["#text/0"], $scope.input_title);
	$input_title__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_promise($scope, input.promise);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
