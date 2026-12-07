// tags/one.marko
const $template$5 = "<i>one <!></i>";
const $walks$5 = "Db%l";
const $setup$5 = ($_) => {};
const $input_id$3 = ($scope, input_id) => _text($scope["#text/0"], input_id);
const $input$4 = ($scope, input) => $input_id$3($scope, input.id);
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", $template$5, $walks$5, 0, $input$4);

// tags/two.marko
const $template$4 = "<b>two <!></b>";
const $walks$4 = "Db%l";
const $setup$4 = ($_) => {};
const $input_id$2 = ($scope, input_id) => _text($scope["#text/0"], input_id);
const $input$3 = ($scope, input) => $input_id$2($scope, input.id);
var two_default = /*@__PURE__*/ _template("__tests__/tags/two.marko", $template$4, $walks$4, 0, $input$3);

// tags/wrap.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/0", "<section><!></section>", "D%", $if_content__setup);
const $input_show$2 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$2 = ($scope, input) => {
	$input_show$2($scope, input.show);
	$input_content($scope, input.content);
};
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$3, "b%c", 0, $input$2);

// tags/child.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $try_content__input_id = /*@__PURE__*/ _closure_get("input_id/7", ($scope) => _text($scope["#text/0"], $scope._._.input_id), ($scope) => $scope._._, "__tests__/tags/child.marko_3_input_id#0:5/subscribe");
const $try_content__setup = $try_content__input_id;
const $placeholder_content__input_id = /*@__PURE__*/ _closure_get("input_id/7", ($scope) => _text($scope["#text/0"], $scope._._.input_id), ($scope) => $scope._._, "__tests__/tags/child.marko_2_input_id#0:5/subscribe");
const $placeholder_content__setup = $placeholder_content__input_id;
const $placeholder_content = _content_resume("__tests__/tags/child.marko_2*content", "loading <!>", "b%", $placeholder_content__setup);
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $wrap_content__input_which__OR__input_id = /*@__PURE__*/ _or(2, ($scope) => $wrap_content__dynamicTag($scope, $scope._.input_which ? one_default : two_default, ($_) => ({ id: $scope._.input_id })));
const $wrap_content__input_which = /*@__PURE__*/ _closure_get("input_which/6", $wrap_content__input_which__OR__input_id, 0, "__tests__/tags/child.marko_1_input_which#0:4/subscribe");
const $wrap_content__try = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content__setup, $placeholder_content);
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_which($scope);
	$wrap_content__input_id($scope);
	$wrap_content__try($scope);
};
const $wrap_content__input_id = /*@__PURE__*/ _closure_get("input_id/7", $wrap_content__input_which__OR__input_id, 0, "__tests__/tags/child.marko_1_input_id#0:5/subscribe");
const $wrap_content = _content_resume("__tests__/tags/child.marko_1*content", "<!><!><!><!>", "b%b%", $wrap_content__setup);
function $setup$2($scope) {
	$input_content($scope["#childScope/0"], $wrap_content($scope));
}
const $input_show$1 = ($scope, input_show) => $input_show$2($scope["#childScope/0"], input_show);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_which$1($scope, input.which);
	$input_id$1($scope, input.id);
};
const $input_which__closure = /*@__PURE__*/ _closure($wrap_content__input_which);
const $input_which$1 = /*@__PURE__*/ _const("input_which", $input_which__closure);
const $input_id__closure = /*@__PURE__*/ _closure($wrap_content__input_id, $placeholder_content__input_id, $try_content__input_id);
const $input_id$1 = /*@__PURE__*/ _const("input_id", $input_id__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($template$2, $template$2);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($walks$2, $walks$2);
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
	$setup$2($scope["#childScope/1"]);
}
const $input_show = ($scope, input_show) => {
	$input_show$1($scope["#childScope/0"], input_show);
	$input_show$1($scope["#childScope/1"], input_show);
};
const $input_which = ($scope, input_which) => {
	$input_which$1($scope["#childScope/0"], input_which);
	$input_id$1($scope["#childScope/1"], String(input_which));
};
const $input_id = ($scope, input_id) => {
	$input_id$1($scope["#childScope/0"], input_id);
	$input_which$1($scope["#childScope/1"], input_id === "zz");
};
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_which($scope, input.which);
	$input_id($scope, input.id);
};
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4, _w5) => `<button class=inc>+</button>${_w0}${_w1}${_w2}${_w3}${_w4}${_w5}<!>`)($template$2, $template$2, $template$2, $template$2, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4, _w5) => ` b/${_w0}&/${_w1}&/${_w2}&/${_w3}&/${_w4}&/${_w5}&b`)($walks$2, $walks$2, $walks$2, $walks$2, $walks$1, $walks$1);
const $n = /*@__PURE__*/ _let("n/7", ($scope) => {
	$input_which$1($scope["#childScope/1"], $scope.n % 2 === 0);
	$input_id$1($scope["#childScope/2"], "i" + $scope.n);
	$input_show$1($scope["#childScope/3"], $scope.n % 2 === 0);
	$input_which($scope["#childScope/5"], $scope.n % 2 === 0);
	$input_id($scope["#childScope/6"], "i" + $scope.n);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$setup$2($scope["#childScope/1"]);
	$input_show$1($scope["#childScope/1"], true);
	$input_id$1($scope["#childScope/1"], "c");
	$setup$2($scope["#childScope/2"]);
	$input_show$1($scope["#childScope/2"], true);
	$input_which$1($scope["#childScope/2"], true);
	$setup$2($scope["#childScope/3"]);
	$input_which$1($scope["#childScope/3"], true);
	$input_id$1($scope["#childScope/3"], "c");
	$setup$2($scope["#childScope/4"]);
	$input_show$1($scope["#childScope/4"], true);
	$input_which$1($scope["#childScope/4"], true);
	$input_id$1($scope["#childScope/4"], "c");
	$setup$1($scope["#childScope/5"]);
	$input_show($scope["#childScope/5"], true);
	$input_id($scope["#childScope/5"], "c");
	$setup$1($scope["#childScope/6"]);
	$input_show($scope["#childScope/6"], true);
	$input_which($scope["#childScope/6"], true);
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
