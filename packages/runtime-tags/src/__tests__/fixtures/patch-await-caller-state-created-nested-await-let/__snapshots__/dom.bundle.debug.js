// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__n = /*@__PURE__*/ _fill("__tests__/tags/show-await.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/6", ($scope) => _text($scope["#text/2"], $scope.n)));
const $await_content2__x = /*@__PURE__*/ _closure_get_setup("__tests__/tags/show-await.marko/subscribe/x#1", "x/3", ($scope) => $await_content2__n($scope, $scope._.x));
const $await_content2__setup__script = _script("__tests__/tags/show-await.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content2__m($scope, $scope.m + "!");
	$await_content2__n($scope, $scope.n + "?");
}));
const $await_content2__setup = ($scope) => {
	$await_content2__x($scope);
	$await_content2__setup__script($scope);
};
const $await_content2__m = /*@__PURE__*/ _fill("__tests__/tags/show-await.marko/fill/m#4", /*@__PURE__*/ _fill_let("m/5", ($scope) => _text($scope["#text/1"], $scope.m)));
const $await_content2__$params = ($scope, y) => $await_content2__m($scope, y);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<button class=m><!>:<!></button>", " D%c%", $await_content2__setup);
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content__setup = $await_content2;
const $await_content__x__closure = /*@__PURE__*/ _closure($await_content2__x);
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	$await_content__await_promise($scope, Promise.resolve($scope.x + "!"));
	$await_content__x__closure($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__p = /*@__PURE__*/ _register("__tests__/template.marko/setup/p#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p)));
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $p = _fill_resume("__tests__/template.marko/fill/p#0", /*@__PURE__*/ _fill_let("p/5", $if_content__p));
const $input_promise = $p;
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
