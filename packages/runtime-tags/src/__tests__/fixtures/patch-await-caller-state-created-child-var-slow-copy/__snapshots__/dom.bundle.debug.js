// tags/child-counter.marko
const $template$2 = "<button class=count> </button>";
const $walks$2 = " D l";
const $n = /*@__PURE__*/ _fill_let("__tests__/tags/child-counter.marko_0_n#2/fill", "n/2", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	_return($scope, $scope.n);
});
const $setup__script$1 = _script("__tests__/tags/child-counter.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$2($scope) {
	$n($scope, 0);
	$setup__script$1($scope);
}
var child_counter_default = /*@__PURE__*/ _template("__tests__/tags/child-counter.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2));

// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__v = _var_resume("__tests__/tags/show-await.marko_1_v#6/var", ($scope, v) => _text($scope["#text/2"], v));
const $await_content__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $await_content__v);
};
const $await_content__$params = ($scope, x) => _text($scope["#text/3"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<em><!>:<!></em>`)($template$2), /*@__PURE__*/ ((_w0) => `0${_w0}&D%c%l`)($walks$2), $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $if_content__p = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#6/fill", "p/6", $if_content__p);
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
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
