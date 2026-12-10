// template.marko
const $title = _let(7, ($scope) => {
	_attr_input_value($scope, "a", $scope.h, $valueChange($scope));
	_text($scope.b, $scope.h);
});
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange = ($scope) => (_new_title) => $title($scope, _new_title);
_resumed.a0 = $valueChange;
