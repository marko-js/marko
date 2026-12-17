// template.marko
const $placeholder_content = _content("b0", "loading");

// child.marko
const $count = /*@__PURE__*/ _let(9, ($scope) => _text($scope.c, $scope.j));
const $value = /*@__PURE__*/ _let(10, ($scope) => _attr_input_value($scope, "d", $scope.k, $valueChange($scope)));
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, $scope.j + $scope.i[$scope.h]);
	});
	_attr_input_value_script($scope, "d");
});
const $valueChange = ($scope) => function(next) {
	if (next.length < 5) $value($scope, next);
};
_resumed.a0 = $valueChange;
