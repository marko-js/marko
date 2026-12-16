// template.marko
const $d = /*@__PURE__*/ _fill_draft("a2", 5, ($scope) => {
	_text($scope.a, $scope.f);
	_attr_input_value($scope, "b", $scope.f, $valueChange($scope));
});
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "b"));
const $valueChange = ($scope) => (_new_d) => $d($scope, _new_d);
_resumed.a0 = $valueChange;
