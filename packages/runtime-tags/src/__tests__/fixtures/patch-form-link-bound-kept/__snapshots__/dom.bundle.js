// template.marko
const $title = _let(10, ($scope) => {
	_attr_input_value($scope, "a", $scope.k, $valueChange($scope));
	_text($scope.c, $scope.k);
});
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange = ($scope) => (_new_title) => $title($scope, _new_title);
_resumed.a0 = $valueChange;
