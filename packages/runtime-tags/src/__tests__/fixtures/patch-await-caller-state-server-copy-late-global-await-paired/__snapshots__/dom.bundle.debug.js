// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__$params = ($scope, y) => _text($scope["#text/0"], y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__setup = $await_content2;
const $await_content__x__$global_flag = /*@__PURE__*/ _fill_global("__tests__/tags/show-await.marko/global/$global_flag#1", /*@__PURE__*/ _global_or(3, ($scope) => $await_content__await_promise($scope, Promise.resolve($scope.x + ":" + _debug_global_read($scope.$global, "flag")))), "flag");
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__$global_flag);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $p = /*@__PURE__*/ _fill("__tests__/template.marko/fill/p#1", /*@__PURE__*/ _fill_let("p/5", ($scope) => $input_promise$1($scope["#childScope/1"], $scope.p)));
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_promise($scope, input.promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
