// template.marko
const $template = "<a href=/next><!> <!></a><input><button> </button>";
const $walks = " D%c%l b D l";
const $count = /*@__PURE__*/ _let("count/6", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	_text($scope["#text/5"], $scope.count);
});
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/7", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), 0, 1, "__tests__/template.marko_0_$pattern#7/action");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#a/0"], "click", function() {
		$count($scope, +$scope.count + 1);
		$scope.go();
	});
	_on($scope["#input/3"], "input", function() {
		$count($scope, +$scope.count + 1);
		$scope.go();
	});
	_on($scope["#button/4"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
});
function $setup($scope) {
	$count($scope, 0);
	$pattern2($scope);
	$setup__script($scope);
}
const $go = /*@__PURE__*/ _const("go");
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/2"], $scope.pending ? "pending" : "idle"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
