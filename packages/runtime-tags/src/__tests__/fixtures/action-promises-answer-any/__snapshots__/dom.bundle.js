// template.marko
const $d = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $saved = /*@__PURE__*/ _let(4, ($scope) => $d($scope, $scope.e));
const $save = _action(/*@__PURE__*/ _let(8, ($scope) => {}), 8, ($scope) => $scope.h, 0, "a1");
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$scope.i("b").catch(() => {});
	});
	_on($scope.c, "click", function() {
		$scope.i("c").catch(() => {});
	});
	_on($scope.d, "click", function() {
		$d($scope, "typed");
	});
});
const $saveFn2 = ($scope) => function(next) {
	$d($scope, next);
	return new Promise((resolve, reject) => {
		(globalThis.settles ||= []).push({
			resolve() {
				$saved($scope, next);
				resolve();
			},
			reject
		});
	});
};
_resumed.a0 = $saveFn2;
