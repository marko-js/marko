// template.marko
const $template = "<button>toggle</button><svg><rect></rect><circle r=1></circle><!></svg>";
const $walks = " bDc%l";
const $show2 = /*@__PURE__*/ _show("#text/1");
const $show = /*@__PURE__*/ _let("show/2", ($scope) => $show2($scope, $scope.show));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
