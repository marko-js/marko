// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $a2 = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_a#2/fill", "a/2", ($scope) => _text($scope["#text/1"], typeof $scope.a));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$a2($scope, () => $scope.a);
}));
function $setup($scope) {
	$a2($scope, $a($scope));
	$setup__script($scope);
}
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko_0/a"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
