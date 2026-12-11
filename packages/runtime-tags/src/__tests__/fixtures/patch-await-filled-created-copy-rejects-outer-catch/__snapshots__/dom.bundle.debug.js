// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content2__$params = ($scope, y) => _text($scope["#text/0"], y);
const $catch_content$1 = _content_resume("__tests__/tags/show-await.marko_3*content", "<i>caught</i>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/5", ($scope) => $try_content__await_promise($scope, $scope._._.input_inner), "__tests__/tags/show-await.marko_2_input_inner#0:4/subscribe", ($scope) => $scope._._);
const $try_content__setup$1 = ($scope) => {
	$try_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup$1, 0, $catch_content$1);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><!><!>", "D l%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_inner$1($scope, input.inner);
};
const $input_inner__closure = /*@__PURE__*/ _closure($try_content__input_inner);
const $input_inner$1 = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<u>outer caught</u>");
const $if_content__input_promise = /*@__PURE__*/ _closure_get("input_promise/8", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._._.input_promise), "__tests__/template.marko_2_input_promise#0:5/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_promise#5/subscribers", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_promise($scope);
	$if_content__q($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__q = /*@__PURE__*/ _closure_get("q/9", ($scope) => $input_inner$1($scope["#childScope/0"], $scope._._.q), "__tests__/template.marko_2_q#0:6/subscribe", ($scope) => $scope._._);
const $try_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $try_content__input_show = /*@__PURE__*/ _closure_get("input_show/7", ($scope) => $try_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/template.marko_1_input_show#0:4/subscribe");
const $try_content__setup = $try_content__input_show;
const $q__closure = /*@__PURE__*/ _closure($if_content__q);
const $q = _fill_let_resume("__tests__/template.marko_0_q#6/fill", "q/6", $q__closure);
const $input_inner = $q;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_inner($scope, input.inner);
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_show__closure = /*@__PURE__*/ _closure($try_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($if_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
