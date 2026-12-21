// template.marko
const $template = "<button>inc</button><!><!>";
const $walks = " b%c";
const $await_content__x__script = _script("__tests__/template.marko/effect/x#1", ($scope) => console.log("await", $scope.x));
const $await_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/0"], $scope.x);
	$await_content__x__script($scope);
});
const $await_content__$params = $await_content__x;
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $n = /*@__PURE__*/ _let("n/2", ($scope) => $await_promise($scope, Promise.resolve($scope.n)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$await_content($scope);
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
