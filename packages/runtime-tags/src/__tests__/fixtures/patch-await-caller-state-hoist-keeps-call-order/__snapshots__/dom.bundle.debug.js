// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function mark(calls, value) {
	calls.push(value);
	return value;
}
const $await_content__a = ($scope, a) => _text($scope["#text/2"], a);
const $await_content__x_name__OR__calls__OR__$a = /*@__PURE__*/ _or_setup("__tests__/tags/show-await.marko/setup/x_name+calls+$a#2", 11, ($scope) => $await_content__a($scope, void 0 !== $scope.$a ? $scope.$a : mark($scope.calls, $scope.x_name)), 2);
const $await_content__x_name__OR__calls = /*@__PURE__*/ _or_setup("__tests__/tags/show-await.marko/setup/x_name+calls#1", 8, ($scope) => _text($scope["#text/1"], mark($scope.calls, $scope.x_name)));
const $await_content__calls = /*@__PURE__*/ _const("calls", ($scope) => {
	_text($scope["#text/0"], mark($scope.calls, "a"));
	_text($scope["#text/3"], $scope.calls.join());
	$await_content__x_name__OR__calls__OR__$a($scope);
	$await_content__x_name__OR__calls($scope);
});
const $await_content__$pattern = ($scope, $pattern) => $await_content__$a($scope, $pattern.a);
const $await_content__setup = ($scope) => {
	$await_content__calls($scope, []);
	$await_content__$pattern($scope, { a: 1 });
};
const $await_content__$a = /*@__PURE__*/ _const("$a", $await_content__x_name__OR__calls__OR__$a);
const $await_content__x_name = /*@__PURE__*/ _const("x_name", ($scope) => {
	$await_content__x_name__OR__calls__OR__$a($scope);
	$await_content__x_name__OR__calls($scope);
});
const $await_content__$params = ($scope, x) => $await_content__x_name($scope, x?.name);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!>:<!></p><pre> </pre>", "D%c%c%lD ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $p = _fill_resume("__tests__/template.marko/fill/p#0", /*@__PURE__*/ _fill_let("p/4", ($scope) => $input_promise$1($scope["#childScope/0"], $scope.p)));
const $input_promise = $p;
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input = ($scope, input) => $input_promise($scope, input.promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
