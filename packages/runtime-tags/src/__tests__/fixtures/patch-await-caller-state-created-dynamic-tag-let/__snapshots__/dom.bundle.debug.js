// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $inputtag_content__m = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_2_m#2/fill", "m/2", ($scope) => _text($scope["#text/1"], $scope.m));
const $inputtag_content__x = /*@__PURE__*/ _closure_get("x/6", ($scope) => $inputtag_content__m($scope, $scope._.x), "__tests__/tags/show-await.marko_2_x#1:2/subscribe", 0, "__tests__/tags/show-await.marko_1_x#2/subscribers", 0);
const $inputtag_content__setup__script = _script("__tests__/tags/show-await.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$inputtag_content__m($scope, $scope.m + "!");
}));
const $inputtag_content__setup = ($scope) => {
	$inputtag_content__x($scope);
	$inputtag_content__setup__script($scope);
};
const $inputtag_content = /*@__PURE__*/ _content("__tests__/tags/show-await.marko_2*content", "<button class=m> </button>", " D ", $inputtag_content__setup);
_content_closures_resume($inputtag_content);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputtag_content);
const $await_content__input_tag = /*@__PURE__*/ _closure_get("input_tag/5", ($scope) => $await_content__dynamicTag($scope, $scope._.input_tag), "__tests__/tags/show-await.marko_1_input_tag#0:4/subscribe");
const $await_content__setup = $await_content__input_tag;
const $await_content__x__closure = /*@__PURE__*/ _closure($inputtag_content__x);
const $await_content__x = /*@__PURE__*/ _const("x", $await_content__x__closure);
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_tag$1($scope, input.tag);
};
const $input_tag__closure = /*@__PURE__*/ _closure($await_content__input_tag);
const $input_tag$1 = /*@__PURE__*/ _const("input_tag", $input_tag__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_tag = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_tag$1($scope["#childScope/0"], $scope._.input_tag), "__tests__/template.marko_1_input_tag#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_tag._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:6/setup");
const $p = _fill_let_resume("__tests__/template.marko_0_p#6/fill", "p/6", $if_content__p);
const $input_promise = $p;
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_tag($scope, input.tag);
};
const $input_tag = /*@__PURE__*/ _const("input_tag", $if_content__input_tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
