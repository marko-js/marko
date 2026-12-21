// template.marko
const $template = "<button> </button><!> <!> <!>";
const $walks = " D l%c%c%b";
const $y = /*@__PURE__*/ _const("y", ($scope) => _text($scope["#text/2"], $scope.y));
const $z = /*@__PURE__*/ _const("z", ($scope) => _text($scope["#text/3"], $scope.z));
const $y__OR__z = ($scope) => _text($scope["#text/4"], $scope.y + $scope.z);
const $x = /*@__PURE__*/ _let("x/5", ($scope) => {
	_text($scope["#text/1"], $scope.x);
	$y($scope, $scope.x + 1);
	$z($scope, $scope.x + 2);
	$y__OR__z($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", () => $x($scope, +$scope.x + 1) - 1));
function $setup($scope) {
	$x($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
