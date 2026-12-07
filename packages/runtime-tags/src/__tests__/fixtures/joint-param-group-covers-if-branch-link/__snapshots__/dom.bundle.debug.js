// tags/panel.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $if_content2__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._._.input_a + ":" + JSON.stringify($scope._._.input_b)));
const $if_content2__input_a = /*@__PURE__*/ _closure_get("input_a/7", $if_content2__input_a__OR__input_b, ($scope) => $scope._._, "__tests__/tags/panel.marko_2_input_a#0:4/subscribe");
const $if_content2__setup = ($scope) => {
	$if_content2__input_a($scope);
	$if_content2__input_b($scope);
};
const $if_content2__input_b = /*@__PURE__*/ _closure_get("input_b/8", $if_content2__input_a__OR__input_b, ($scope) => $scope._._, "__tests__/tags/panel.marko_2_input_b#0:5/subscribe");
const $if_content__if = /*@__PURE__*/ _if("#span/0", "<i> </i>", "D ", $if_content2__setup);
const $if_content__input_show = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.input_show ? 0 : 1));
const $if_content__setup = $if_content__input_show;
const $if = /*@__PURE__*/ _if("#text/0", "<span></span>", " ", $if_content__setup);
const $input_show$1 = /*@__PURE__*/ _const("input_show", ($scope) => {
	$if($scope, $scope.input_show ? 0 : 1);
	$if_content__input_show($scope);
});
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_a$1($scope, input.a);
	$input_b$1($scope, input.b);
};
const $input_a__closure = /*@__PURE__*/ _closure($if_content2__input_a);
const $input_a$1 = /*@__PURE__*/ _const("input_a", $input_a__closure);
const $input_b__closure = /*@__PURE__*/ _closure($if_content2__input_b);
const $input_b$1 = /*@__PURE__*/ _const("input_b", $input_b__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$2, "b%c", 0, $input$1);

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}<!>`)($template$2, $template$2, $template$2);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&b`)("b%c", "b%c", "b%c");
const $input_a = ($scope, input_a) => {
	$input_a$1($scope["#childScope/0"], input_a);
	$input_b$1($scope["#childScope/1"], input_a);
	$input_b$1($scope["#childScope/2"], input_a);
};
const $input_b = ($scope, input_b) => {
	$input_b$1($scope["#childScope/0"], input_b);
	$input_a$1($scope["#childScope/1"], input_b);
};
const $input_show = ($scope, input_show) => {
	$input_show$1($scope["#childScope/0"], input_show);
	$input_show$1($scope["#childScope/1"], input_show);
	$input_show$1($scope["#childScope/2"], input_show);
};
function $setup$1($scope) {
	$input_a$1($scope["#childScope/2"], 1);
}
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
	$input_show($scope, input.show);
};
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4, _w5, _w6, _w7, _w8) => `<button class=inc>+</button>${_w0}${_w1}${_w2}${_w3}${_w4}${_w5}${_w6}${_w7}${_w8}<!>`)($template$2, $template$2, $template$2, $template$2, $template$2, $template$2, $template$1, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4, _w5, _w6, _w7, _w8) => ` b/${_w0}&/${_w1}&/${_w2}&/${_w3}&/${_w4}&/${_w5}&/${_w6}&/${_w7}&/${_w8}&b`)("b%c", "b%c", "b%c", "b%c", "b%c", "b%c", $walks$1, $walks$1, $walks$1);
const $n = /*@__PURE__*/ _let("n/10", ($scope) => {
	$input_a$1($scope["#childScope/1"], $scope.n);
	$input_b$1($scope["#childScope/2"], $scope.n);
	$input_a$1($scope["#childScope/3"], $scope.n);
	$input_b$1($scope["#childScope/3"], $scope.n);
	$input_show$1($scope["#childScope/4"], $scope.n % 2 === 0);
	$input_a$1($scope["#childScope/5"], $scope.n);
	$input_show$1($scope["#childScope/5"], $scope.n % 2 === 0);
	$input_b$1($scope["#childScope/6"], { value: $scope.n });
	$input_a($scope["#childScope/7"], $scope.n);
	$input_b($scope["#childScope/8"], $scope.n);
	$input_show($scope["#childScope/8"], $scope.n % 2 === 0);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$input_b$1($scope["#childScope/1"], 1);
	$input_show$1($scope["#childScope/1"], true);
	$input_a$1($scope["#childScope/2"], 1);
	$input_show$1($scope["#childScope/2"], true);
	$input_show$1($scope["#childScope/3"], true);
	$input_a$1($scope["#childScope/4"], 1);
	$input_b$1($scope["#childScope/4"], 1);
	$input_b$1($scope["#childScope/5"], 1);
	$input_a$1($scope["#childScope/6"], 1);
	$input_show$1($scope["#childScope/6"], true);
	$setup$1($scope["#childScope/7"]);
	$input_b($scope["#childScope/7"], 1);
	$input_show($scope["#childScope/7"], true);
	$setup$1($scope["#childScope/8"]);
	$input_a($scope["#childScope/8"], 1);
	$setup$1($scope["#childScope/9"]);
	$input_a($scope["#childScope/9"], 1);
	$input_b($scope["#childScope/9"], 1);
	$input_show($scope["#childScope/9"], true);
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
