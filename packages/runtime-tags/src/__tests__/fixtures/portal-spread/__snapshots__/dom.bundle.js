// template.marko
const $open__script = _script("a1", ($scope) => {
	_attrs_script($scope, "b");
	_attrs_script($scope, "c");
});
const $open = /*@__PURE__*/ _let(5, ($scope) => {
	_attrs_content($scope, "b", {
		id: "a",
		...$scope.f ? {
			title: "blue",
			class: "light",
			style: "color:red"
		} : {}
	});
	_attrs_partial($scope, "c", {
		id: "partial",
		...$scope.f ? { title: "hint" } : {}
	}, {
		value: 1,
		valueChange: 1
	});
	$open__script($scope);
});
const $value = /*@__PURE__*/ _let(6, ($scope) => _attr_input_value($scope, "c", $scope.g, $valueChange($scope)));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, !$scope.f);
	});
	_attr_input_value_script($scope, "c");
});
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed.a0 = $valueChange;
