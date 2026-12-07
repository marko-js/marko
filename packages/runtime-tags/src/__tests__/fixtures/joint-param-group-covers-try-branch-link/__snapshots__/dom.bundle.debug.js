// tags/child.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
function check(title, fail) {
	if (fail) {
		const err = new Error("boom " + title, { cause: new Error("cause") });
		err.extra = "extra";
		throw err;
	}
	return title;
}
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/child.marko_4*content", "<p> </p>", "D ", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_slow = /*@__PURE__*/ _closure_get("input_slow/8", ($scope) => $try_content2__await_promise($scope, $scope._.input_slow), 0, "__tests__/tags/child.marko_3_input_slow#0:5/subscribe");
const $try_content2__setup = ($scope) => {
	$try_content2__input_slow($scope);
	$await_content($scope);
};
const $try_content__input_title__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], check($scope._._.input_title, $scope._._.input_fail)));
const $try_content__input_title = /*@__PURE__*/ _closure_get("input_title/6", $try_content__input_title__OR__input_fail, ($scope) => $scope._._, "__tests__/tags/child.marko_2_input_title#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_title($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/7", $try_content__input_title__OR__input_fail, ($scope) => $scope._._, "__tests__/tags/child.marko_2_input_fail#0:4/subscribe");
const $placeholder_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $placeholder_content__setup = $placeholder_content__try;
const $placeholder_content = _content_resume("__tests__/tags/child.marko_1*content", "<!><!><!>", "b%", $placeholder_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content);
const $setup$2 = $try;
const $input$1 = ($scope, input) => {
	$input_title$1($scope, input.title);
	$input_fail$1($scope, input.fail);
	$input_slow($scope, input.slow);
};
const $input_title__closure = /*@__PURE__*/ _closure($try_content__input_title);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail$1 = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_slow__closure = /*@__PURE__*/ _closure($try_content2__input_slow);
const $input_slow = /*@__PURE__*/ _const("input_slow", $input_slow__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, "b%c", $setup$2, $input$1);

// tags/mid.marko
const $template$1 = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($template$2, $template$2);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)("b%c", "b%c");
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
	$input_slow($scope["#childScope/0"], resolveAfter("m1", 2));
	$setup$2($scope["#childScope/1"]);
	$input_slow($scope["#childScope/1"], resolveAfter("m2", 2));
}
const $input_title = ($scope, input_title) => {
	$input_title$1($scope["#childScope/0"], input_title);
	$input_fail$1($scope["#childScope/1"], input_title === "zz");
};
const $input_fail = ($scope, input_fail) => {
	$input_fail$1($scope["#childScope/0"], input_fail);
	$input_title$1($scope["#childScope/1"], String(input_fail));
};
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_fail($scope, input.fail);
};
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4, _w5) => `<button class=inc>+</button>${_w0}${_w1}${_w2}${_w3}${_w4}${_w5}<!>`)($template$2, $template$2, $template$2, $template$2, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4, _w5) => ` b/${_w0}&/${_w1}&/${_w2}&/${_w3}&/${_w4}&/${_w5}&b`)("b%c", "b%c", "b%c", "b%c", $walks$1, $walks$1);
const $n = /*@__PURE__*/ _let("n/7", ($scope) => {
	$input_title$1($scope["#childScope/1"], "t" + $scope.n);
	$input_fail$1($scope["#childScope/2"], $scope.n > 5);
	$input_title$1($scope["#childScope/4"], "t" + $scope.n);
	$input_fail$1($scope["#childScope/4"], $scope.n > 5);
	$input_title($scope["#childScope/5"], "t" + $scope.n);
	$input_fail($scope["#childScope/6"], $scope.n > 5);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$setup$2($scope["#childScope/1"]);
	$input_fail$1($scope["#childScope/1"], false);
	$input_slow($scope["#childScope/1"], resolveAfter("s1", 2));
	$setup$2($scope["#childScope/2"]);
	$input_title$1($scope["#childScope/2"], "t");
	$input_slow($scope["#childScope/2"], resolveAfter("s2", 2));
	$setup$2($scope["#childScope/3"]);
	$input_title$1($scope["#childScope/3"], "t");
	$input_fail$1($scope["#childScope/3"], false);
	$input_slow($scope["#childScope/3"], resolveAfter("s3", 2));
	$setup$2($scope["#childScope/4"]);
	$input_slow($scope["#childScope/4"], resolveAfter("s4", 2));
	$setup$1($scope["#childScope/5"]);
	$input_fail($scope["#childScope/5"], false);
	$setup$1($scope["#childScope/6"]);
	$input_title($scope["#childScope/6"], "t");
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
