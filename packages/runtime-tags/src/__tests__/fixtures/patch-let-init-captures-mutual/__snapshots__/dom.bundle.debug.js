// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $b_getter = _hoist_resume("__tests__/template.marko/getter/b#0", "b");
const $b2 = _let("b/3", ($scope) => _debug_assert_hoist($scope.b));
const $a2 = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#4", /*@__PURE__*/ _fill_let("a/2", ($scope) => {
	_text($scope["#text/1"], typeof $scope.a);
	$b2($scope, $b($scope));
}));
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$a2($scope, $scope.b);
}));
function $setup($scope) {
	$a2($scope, $a($scope));
	$setup__script($scope);
}
const $b = ($scope) => () => $scope.a;
const $a = ($scope) => () => $b_getter($scope);
_resumed["__tests__/template.marko/fn/$b#2"] = $b;
_resumed["__tests__/template.marko/fn/$a#1"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
