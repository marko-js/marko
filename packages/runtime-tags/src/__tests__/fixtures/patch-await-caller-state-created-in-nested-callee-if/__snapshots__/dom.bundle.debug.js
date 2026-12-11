// tags/show-await.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_4*content", " ", " ", 0, $catch_content__$params);
const $try_content__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_3_m#2/fill", "m/2", ($scope) => _text($scope["#text/1"], $scope.m));
const $try_content__x = /*@__PURE__*/ _closure_get("x/6", ($scope) => $try_content__m($scope, $scope._.x), "__tests__/tags/show-await.marko_3_x#2:2/subscribe");
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_3", ($scope) => _on($scope["#button/0"], "click", function() {
	$try_content__m($scope, $scope.m + "!");
}));
const $try_content__setup = ($scope) => {
	$try_content__x($scope);
	$try_content__setup__script($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<button class=m> </button>", " D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($try_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise), "__tests__/tags/show-await.marko_1_input_promise#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show$2 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$2 = ($scope, input) => {
	$input_show$2($scope, input.show);
	$input_promise$2($scope, input.promise);
};
const $input_promise$2 = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$2, "b%c", 0, $input$2);

// tags/show-outer.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = ($_) => {};
const $input_promise$1 = ($scope, input_promise) => $input_promise$2($scope["#childScope/0"], input_promise);
const $input_show$1 = ($scope, input_show) => $input_show$2($scope["#childScope/0"], input_show);
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_show$1($scope, input.show);
};
var show_outer_default = /*@__PURE__*/ _template("__tests__/tags/show-outer.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = ($_) => {};
const $p = _fill_let_resume("__tests__/template.marko_0_p#5/fill", "p/5", ($scope) => $input_promise$1($scope["#childScope/0"], $scope.p));
const $input_promise = $p;
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
