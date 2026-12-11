// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", " ", " ", 0, $catch_content__$params);
const $try_content__m__script = _script("__tests__/tags/show-await.marko_2_m#3", ($scope) => _debug_el_read($scope["#output/0"]).textContent = (parseInt(_debug_el_read($scope["#output/0"]).textContent) || 0) + 1 + " " + $scope.m);
const $try_content__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_2_m#3/fill", "m/3", ($scope) => {
	_text($scope["#text/2"], $scope.m);
	$try_content__m__script($scope);
});
const $try_content__x = /*@__PURE__*/ _closure_get("x/3", ($scope) => $try_content__m($scope, $scope._.x), "__tests__/tags/show-await.marko_2_x#1:2/subscribe");
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _on($scope["#button/1"], "click", function() {
	$try_content__m($scope, $scope.m + "!");
}));
const $try_content__setup = ($scope) => {
	$try_content__x($scope);
	$try_content__setup__script($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<output></output><button class=m> </button>", " b D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__x__closure = /*@__PURE__*/ _closure($try_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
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
const $if_content__p = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $p = _fill_let_resume("__tests__/template.marko_0_p#5/fill", "p/5", $if_content__p);
const $input_promise = $p;
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
