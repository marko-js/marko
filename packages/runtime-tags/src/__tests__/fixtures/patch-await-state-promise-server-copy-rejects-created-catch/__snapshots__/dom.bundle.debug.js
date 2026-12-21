// template.marko
const $template = "<!><!><b> </b>";
const $walks = "b%bD l";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<em> </em>", "D ", 0, $catch_content__$params);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/7", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/p#0", "p/8", ($scope) => $try_content__await_promise($scope, $scope._.p));
const $try_content__setup = ($scope) => {
	$try_content__p($scope);
	$await_content($scope);
};
const $p__closure = /*@__PURE__*/ _closure($try_content__p);
const $p = _fill_resume("__tests__/template.marko/fill/p#3", /*@__PURE__*/ _fill_let("p/6", $p__closure));
const $input_promise = $p;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/1"], $scope.input_label);
	$input_label__closure($scope);
});
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
