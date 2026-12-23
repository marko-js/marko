// template.marko
const $template = "<button>+</button><b> </b><p> </p>";
const $walks = " bD lD l";
const $total = /*@__PURE__*/ _const("total", ($scope) => $shown($scope, $scope.total));
const $count__OR__total = ($scope) => _text($scope["#text/2"], $scope.total + " for " + $scope.count);
const $count = /*@__PURE__*/ _let("count/3", ($scope) => {
	$total($scope, $scope.count * 2);
	$count__OR__total($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
const $shown = ($scope, total) => _text($scope["#text/1"], total);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
