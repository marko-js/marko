// tags/other.marko
const $template$1 = "<button>inc</button>";
const $walks$1 = " b";
const $n = /*@__PURE__*/ _let("n/1", ($scope) => _return($scope, Promise.resolve($scope.n)));
const $setup__script = _script("__tests__/tags/other.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$1($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
var other_default = /*@__PURE__*/ _template("__tests__/tags/other.marko", $template$1, " b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b1b%c";
const $await_content__x__script = _script("__tests__/template.marko/effect/x#1", ($scope) => console.log("await", $scope.x));
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/0"], $scope.x);
	$await_content__x__script($scope);
});
const $await_content__$params = $await_content__x;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v);
const $await_content = /*@__PURE__*/ _await_content("#text/2", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $v = _var_resume("__tests__/template.marko/var/v#0", $await_promise);
const $input_show = ($scope, input_show) => $dynamicTag($scope, input_show && other_default);
const $setup = $await_content;
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
