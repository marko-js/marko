// tags/view.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $await_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/tags/view.marko/subscribe/input_title#0", "input_title/5", ($scope) => _text($scope["#text/1"], $scope._.input_title));
const $await_content__setup = $await_content__input_title;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x.toFixed(1));
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$2 = $await_content;
const $input_promise = $await_promise;
const $input$2 = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_title$2($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($await_content__input_title);
const $input_title$2 = /*@__PURE__*/ _const("input_title", $input_title__closure);
var view_default = /*@__PURE__*/ _template("__tests__/tags/view.marko", $template$2, "b%c", $setup$2, $input$2);

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
}
const $input_n$1 = ($scope, input_n) => $input_promise($scope["#childScope/0"], Promise.resolve(input_n));
const $input_title$1 = ($scope, input_title) => $input_title$2($scope["#childScope/0"], input_title);
const $input$1 = ($scope, input) => {
	$input_n$1($scope, input.n);
	$input_title$1($scope, input.title);
};
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc>inc</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)($walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => $input_n$1($scope["#childScope/1"], $scope.n)));
const $input_n = $n;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/1"], input_title);
const $input = ($scope, input) => {
	$input_n($scope, input.n);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
