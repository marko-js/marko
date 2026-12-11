// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_kind = /*@__PURE__*/ _closure_get("input_kind/5", ($scope) => _text($scope["#text/0"], $scope._.input_kind), "__tests__/tags/show-await.marko_1_input_kind#0:4/subscribe");
const $await_content__setup = $await_content__input_kind;
const $await_content__$params = ($scope, x) => _text($scope["#text/1"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_kind($scope, input.kind);
};
const $input_kind__closure = /*@__PURE__*/ _closure($await_content__input_kind);
const $input_kind = /*@__PURE__*/ _const("input_kind", $input_kind__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", ($scope) => _text($scope["#text/0"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:6/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#6/subscribers", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__p($scope);
	$setup$1($scope["#childScope/1"]);
	$input_kind($scope["#childScope/1"], "static");
};
const $try_content__p = /*@__PURE__*/ _closure_get("p/9", ($scope) => $input_promise$1($scope["#childScope/1"], $scope._._.p), "__tests__/template.marko_2_p#0:7/subscribe", ($scope) => $scope._._);
const $if_content__try = /*@__PURE__*/ _try("#text/0", /*@__PURE__*/ ((_w0) => `<b> </b>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c"), $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $p__closure = /*@__PURE__*/ _closure($try_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $p__closure);
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
