// tags/child.marko
const $template$1 = "<button>inc</button>";
const $walks$1 = " b";
const $n = /*@__PURE__*/ _let("n/1", ($scope) => _return($scope, $scope.n ? Promise.resolve($scope.n) : Promise.reject(new Error("fail"))));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$1($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__x__script = _script("__tests__/template.marko/effect/x#2", ($scope) => console.log("await", $scope.x));
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/0"], $scope.x);
	$await_content__x__script($scope);
});
const $await_content__$params = $await_content__x;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "caught <!>", "b%", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/2", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $try_content__v = _var_resume("__tests__/template.marko/var/v#0", $try_content__await_promise);
const $try_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$await_content($scope);
	_var($scope, "#childScope/0", $try_content__v);
};
const $try = /*@__PURE__*/ _try("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($template$1), /*@__PURE__*/ ((_w0) => `0${_w0}&%c`)(" b"), $try_content__setup, 0, $catch_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
