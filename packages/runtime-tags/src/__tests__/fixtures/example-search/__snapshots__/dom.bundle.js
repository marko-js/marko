// template.marko
const $placeholder_content = _content("a3", "<i>loading</i>");
const $q = /*@__PURE__*/ _draft(9, ($scope) => _attr_input_value($scope, "b", $scope.j, $valueChange($scope)));
const $search__script = _script("a5", ($scope) => _on($scope.a, "submit", $scope.l));
const $search = _action(/*@__PURE__*/ _let(11, ($scope) => {
	$search_pending($scope, $scope.l?.pending);
	$search__script($scope);
}), 11, 0, ($_) => $search_pending, "a1");
const $search_pending = /*@__PURE__*/ _const(12, ($scope) => _attr_class_item($scope.c, "pending", $scope.m));
const $setup__script = _script("a4", ($scope) => {
	_attr_input_value_script($scope, "b");
	_on($scope.b, "change", function() {
		$scope.a.requestSubmit();
	});
});
const $valueChange = ($scope) => (_new_q) => $q($scope, _new_q);
_resumed.a0 = $valueChange;
