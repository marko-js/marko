// template.marko
const $template = "<a href=/next><!> <!></a><input><button> </button>";
const $walks = " D%c%l b D l";
const $count = /*@__PURE__*/ _let("count/6", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	_text($scope["#text/5"], $scope.count);
});
const $go = _action_resume(/*@__PURE__*/ _let("go/7", ($scope) => $go_pending($scope, $scope.go?.pending)), "go/7", 0, ($_) => $go_pending, "__tests__/template.marko_0_go#7/action");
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
	$go($scope);
	$setup__script($scope);
}
const $go_pending = /*@__PURE__*/ _const("go_pending", ($scope) => _text($scope["#text/2"], $scope.go_pending ? "pending" : "idle"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
