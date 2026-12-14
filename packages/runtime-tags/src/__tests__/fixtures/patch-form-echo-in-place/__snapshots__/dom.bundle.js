// template.marko
const $body = _let(10, ($scope) => {
	_attr_input_value($scope, "b", $scope.k, $valueChange($scope));
	_text($scope.d, $scope.k);
});
const $setup__script = _script("a3", ($scope) => _attr_input_value_script($scope, "b"));
const $valueChange = ($scope) => (_new_body) => $body($scope, _new_body);
_resumed.a0 = $valueChange;
