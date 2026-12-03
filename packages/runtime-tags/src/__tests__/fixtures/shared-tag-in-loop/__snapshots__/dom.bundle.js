// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $shared_content__count = /*@__PURE__*/ _let(0, ($scope) => _return($scope, $scope.a));
const $shared_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$shared_content__count($scope, 0);
};
const $shared = /*@__PURE__*/ _shared(2, "b1", ($_) => $count, 0, 0, $shared_content__setup);
const $count = _shared_var_resume("b2", /*@__PURE__*/ _const(4, ($scope) => _text($scope.b, $scope.e)), 2);
const $setup__script$1 = _script("b3", ($scope) => _on($scope.a, "click", function() {
	_var_change($scope["Ac"], +$scope.e + 1);
}));
function $setup($scope) {
	$shared($scope);
	$setup__script$1($scope);
}
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed.b0 = $valueChange;

// template.marko
const $for_content__setup = ($scope) => $setup($scope.b);
const $for_content__$params = ($scope, row) => _attr_class($scope.a, `row-${row}`);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($template), /*@__PURE__*/ ((_w0) => ` D/${_w0}&l`)($walks), $for_content__setup, $for_content__$params);
const $rows = /*@__PURE__*/ _let(3, ($scope) => $for($scope, [$scope.d]));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.b, "click", function() {
		$rows($scope, $scope.d.slice(1));
	});
	_on($scope.c, "click", function() {
		$rows($scope, [...$scope.d, $scope.d.length + 10]);
	});
});
