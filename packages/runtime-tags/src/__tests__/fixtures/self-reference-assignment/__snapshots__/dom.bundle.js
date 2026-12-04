// tags/counter.marko
const $count$1 = /*@__PURE__*/ _let(5, ($scope) => {
	_return($scope, $scope.f);
	_text($scope.b, $scope.f);
});
const $setup__script$1 = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$scope.d.step();
}));
const $valueChange = ($scope) => function(next) {
	$count$1($scope, next);
};
_resumed.b0 = $valueChange;

// tags/pair.marko
const $value$1 = /*@__PURE__*/ _let(5, ($scope) => {
	_return($scope, {
		value: $scope.f,
		valueChange: $_return($scope)
	});
	_text($scope.b, $scope.f);
});
const $setup__script = _script("c1", ($scope) => _on($scope.a, "click", function() {
	$scope.d.step();
}));
const $_return = ($scope) => function(next) {
	$value$1($scope, next);
};
_resumed.c0 = $_return;

// template.marko
const $count = _var_resume("a3", /*@__PURE__*/ _const(9, ($scope) => _text($scope.g, $scope.j)));
const $pattern3 = _var_resume("a4", ($scope, $pattern) => {
	$value($scope, $pattern.value);
	$valueChange3($scope, $pattern.valueChange);
});
const $value = /*@__PURE__*/ _const(11, ($scope) => _text($scope.h, $scope.l));
const $valueChange3 = /*@__PURE__*/ _const(12);
const $pattern4 = _var_resume("a5", ($scope, $pattern2) => {
	$other($scope, $pattern2.value);
	$valueChange4($scope, $pattern2.valueChange);
});
const $other = /*@__PURE__*/ _const(14, ($scope) => _text($scope.i, $scope.o));
const $valueChange4 = /*@__PURE__*/ _const(15);
const $step3 = ($scope) => function() {
	$scope.p(+$scope.o + 1);
};
const $step2 = ($scope) => function() {
	$scope.m($scope.l + 1);
};
const $step = ($scope) => function() {
	_var_change($scope.a, $scope.j + 1);
};
_resumed.a2 = $step3;
_resumed.a1 = $step2;
_resumed.a0 = $step;
