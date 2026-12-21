// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $a2 = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#2", /*@__PURE__*/ _fill_let("a/2", ($scope) => _text($scope["#text/1"], typeof $scope.a)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$a2($scope, () => $scope.a);
}));
function $setup($scope) {
	$a2($scope, $a($scope));
	$setup__script($scope);
}
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
