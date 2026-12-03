// tags/cell.marko
const $shared_content__value = /*@__PURE__*/ _let(3, ($scope) => _return($scope, $scope.d));
const $shared_content__setup = ($scope) => _return_change($scope, $valueChange($scope));
const $shared_content__$params = ($scope, $temp) => $shared_content__value($scope, `${$temp.key}:`);
const $shared = /*@__PURE__*/ _shared(2, "b1", ($_) => $value, 0, 0, $shared_content__setup, $shared_content__$params);
const $value = _shared_var_resume("b2", /*@__PURE__*/ _const(7, ($scope) => _text($scope.b, $scope.h)), 2);
const $input_name = ($scope, input_name) => {
	_attr_class($scope.a, input_name);
	$shared($scope, ($_) => ({ key: input_name }));
};
const $setup__script$1 = _script("b3", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], $scope.h + "!");
}));
const $valueChange = ($scope) => function(next) {
	$shared_content__value($scope, next);
};
_resumed.b0 = $valueChange;

// template.marko
const $name = /*@__PURE__*/ _let(4, ($scope) => $input_name($scope.c, $scope.e));
const $setup__script = _script("a0", ($scope) => _on($scope.d, "click", function() {
	$name($scope, "b");
}));
