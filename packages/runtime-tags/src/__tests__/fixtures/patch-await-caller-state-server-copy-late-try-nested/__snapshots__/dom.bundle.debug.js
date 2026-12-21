// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content2 = _content_resume("__tests__/tags/show-await.marko/content#3", "inner");
const $catch_content = _content_resume("__tests__/tags/show-await.marko/content#2", "failed");
const $try_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#1", "input_label/5", ($scope) => _text($scope["#text/0"], $scope._._._.input_label), ($scope) => $scope._._._);
const $try_content2__setup = $try_content2__input_label;
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/input_label#0", "input_label/5", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._);
const $try_content__try = /*@__PURE__*/ _try("#text/1", "<i> </i>", "D ", $try_content2__setup, 0, $catch_content2);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__try($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<b> </b><!><!>", "D l%", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><p> </p>", "b%bD ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label$1($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label, $try_content2__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/6", ($scope) => $input_promise$1($scope["#childScope/1"], $scope.p)));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/1"], input_label);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
