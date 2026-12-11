// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function clientOnly() {
	throw new Error("client only");
}
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", "<i>caught <!></i>", "Db%", 0, $catch_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get("n/7", ($scope) => _text($scope["#text/0"], typeof document === "object" && $scope._.n ? clientOnly() : "ok"), "__tests__/tags/show-await.marko_2_n#1:6/subscribe");
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _debug_el_read($scope._["#output/2"]).textContent += "mounted");
const $try_content__setup = ($scope) => {
	$try_content__n($scope);
	$try_content__setup__script($scope);
};
const $await_content__n__closure = /*@__PURE__*/ _closure($try_content__n);
const $await_content__n = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_1_n#6/fill", "n/6", $await_content__n__closure);
const $await_content__try = /*@__PURE__*/ _try("#text/3", "<span> </span>", "D ", $try_content__setup, 0, $catch_content);
const $await_content__setup__script = _script("__tests__/tags/show-await.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__n($scope, +$scope.n + 1);
}));
const $await_content__setup = ($scope) => {
	$await_content__n($scope, 1);
	$await_content__try($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button class=inc> </button><output></output><!><!>", " D l b%", $await_content__setup);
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
