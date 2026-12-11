// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $tag_content = _content_resume("__tests__/tags/show-await.marko_2*content", "named");
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $tag_content);
const $await_content__tag = /*@__PURE__*/ _fill_let("__tests__/tags/show-await.marko_1_tag#5/fill", "tag/5", ($scope) => $await_content__dynamicTag($scope, $scope.tag, ($_) => ({ class: "named" })));
const $await_content__input_tag = /*@__PURE__*/ _closure_get("input_tag/5", ($scope) => $await_content__tag($scope, $scope._.input_tag), "__tests__/tags/show-await.marko_1_input_tag#0:4/subscribe");
const $await_content__setup__script = _script("__tests__/tags/show-await.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__tag($scope, "em");
}));
const $await_content__setup = ($scope) => {
	$await_content__input_tag($scope);
	$await_content__setup__script($scope);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button class=em>em</button><!><p> </p>", " b%bD ", $await_content__setup);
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
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $if_content__input_tag = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_tag$1($scope["#childScope/0"], $scope._.input_tag), "__tests__/template.marko_1_input_tag#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_tag._($scope);
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__p = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:7/setup");
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $if_content__p);
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
	$input_tag($scope, input.tag);
};
const $input_tag = /*@__PURE__*/ _const("input_tag", $if_content__input_tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
