// template.marko
const $title = /*@__PURE__*/ _fill_draft("a4", 6, ($scope) => {
	_attr_input_value($scope, "a", $scope.g, $valueChange($scope));
	_text($scope.b, $scope.g);
});
const $pattern2 = _action(_let(9, ($scope) => $change($scope, $scope.j[0])), "a2", ($scope) => $scope.i);
const $setup__script = _script("a3", ($scope) => {
	_attr_input_value_script($scope, "a");
	_on($scope.c, "click", function() {
		$scope.k();
	});
});
const $change = /*@__PURE__*/ _const(10);
const $valueChange = ($scope) => function(next) {
	$title($scope, next);
	if (next === "start") throw new Error("reset");
};
const $changeFn2 = ($scope) => () => {
	$title($scope, "temporary");
};
_resumed.a0 = $valueChange;
_resumed.a1 = $changeFn2;
