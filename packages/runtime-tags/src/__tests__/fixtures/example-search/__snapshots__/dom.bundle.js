// template.marko
const $placeholder_content = _content("a3", "<i>loading</i>");
const $q = /*@__PURE__*/ _draft(9, ($scope) => _attr_input_value($scope, "b", $scope.j, $valueChange($scope)));
const $pattern2 = _action(/*@__PURE__*/ _let(11, ($scope) => {
	$search($scope, $scope.l[0]);
	$pending($scope, $scope.l[1]);
}), 0, 1, "a1");
const $search__script = _script("a5", ($scope) => _on($scope.a, "submit", $scope.m));
const $search = /*@__PURE__*/ _const(12, $search__script);
const $pending = /*@__PURE__*/ _const(13, ($scope) => _attr_class_item($scope.c, "pending", $scope.n));
const $setup__script = _script("a4", ($scope) => {
	_attr_input_value_script($scope, "b");
	_on($scope.b, "change", function() {
		$scope.a.requestSubmit();
	});
});
const $valueChange = ($scope) => (_new_q) => $q($scope, _new_q);
_resumed.a0 = $valueChange;
