// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function fail() {
	throw new Error("failed");
}
const $catch_content = _content_resume("__tests__/tags/show-await.marko_3*content", "<i>caught</i>");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/5", ($scope) => _text($scope["#text/0"], $scope._._.input_fail ? fail() : "ok"), "__tests__/tags/show-await.marko_2_input_fail#0:4/subscribe", ($scope) => $scope._._);
const $try_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _debug_el_read($scope._["#output/1"]).textContent += "mounted");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__setup__script($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/2", "<span> </span>", "D ", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><output></output><!><!>", "D l b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_fail$1($scope, input.fail);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail$1 = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=plain>plain</button><!><!>";
const $walks = " b%c";
const $if_content__input_fail = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_fail$1($scope["#childScope/0"], $scope._.input_fail), "__tests__/template.marko_1_input_fail#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_fail._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:7/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $if_content__p);
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, "plain");
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_fail($scope, input.fail);
};
const $input_fail = /*@__PURE__*/ _const("input_fail", $if_content__input_fail);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
