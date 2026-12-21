// template.marko
const $template = "<button><input><input></button>";
const $walks = " D b l";
const $count__OR__$valueChange = /*@__PURE__*/ _or(5, ($scope) => {
	_attr_input_value($scope, "#input/1", $scope.count, $scope.$valueChange);
	_attr_input_value($scope, "#input/2", $scope.count, $scope.$valueChange);
});
const $count = /*@__PURE__*/ _let("count/3", $count__OR__$valueChange);
const $valueChange3 = /*@__PURE__*/ _const("$valueChange", $count__OR__$valueChange);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
	_attr_input_value_script($scope, "#input/1");
	_attr_input_value_script($scope, "#input/2");
});
function $setup($scope) {
	$count($scope, 0);
	$valueChange3($scope, $valueChange2($scope));
	$setup__script($scope);
}
const $valueChange2 = ($scope) => (_new_count) => $count($scope, _new_count);
_resumed["__tests__/template.marko/fn/$valueChange2#0"] = $valueChange2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
