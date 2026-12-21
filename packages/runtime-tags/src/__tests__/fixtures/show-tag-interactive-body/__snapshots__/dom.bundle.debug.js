// template.marko
const $template = "<button id=toggle>toggle</button><button id=inc>count <!></button><!><!>";
const $walks = " b Db%l%c";
const $show = /*@__PURE__*/ _show("#text/3");
const $visible = /*@__PURE__*/ _let("visible/4", ($scope) => $show($scope, $scope.visible));
const $count = /*@__PURE__*/ _let("count/5", ($scope) => _text($scope["#text/2"], $scope.count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$visible($scope, !$scope.visible);
	});
	_on($scope["#button/1"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
});
function $setup($scope) {
	$visible($scope, false);
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
