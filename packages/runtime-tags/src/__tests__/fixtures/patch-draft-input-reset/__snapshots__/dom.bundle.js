// template.marko
const $d = /*@__PURE__*/ _fill_draft("a2", 5, ($scope) => {
	_attr_input_value($scope, "a", $scope.f, $valueChange($scope));
	_text($scope.b, $scope.f);
});
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange = ($scope) => (_new_d) => $d($scope, _new_d);
_resumed.a0 = $valueChange;
