// template.marko
const $placeholder_content = _content("b0", "loading");

// child.marko
const $count = /*@__PURE__*/ _let(3, ($scope) => _text($scope.b, $scope.d));
const $value = /*@__PURE__*/ _let(4, ($scope) => _attr_input_value($scope, "c", $scope.e, $valueChange($scope)));
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.d + 1);
	});
	if (!$scope.a.isConnected) throw new Error("Lazy effect ran before the swap");
	console.log("connected");
	_attr_input_value_script($scope, "c");
});
const $valueChange = ($scope) => function(next) {
	if (next.length < 5) $value($scope, next);
};
_resumed.a0 = $valueChange;
