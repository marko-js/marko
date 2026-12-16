// template.marko
const $page = /*@__PURE__*/ _fill_draft("a3", 7, ($scope) => _text($scope.d, $scope.h));
const $pattern2 = _action(_let(10, ($scope) => $save($scope, $scope.k[0])), "a1", ($scope) => $scope.j);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function(ev) {
		ev.preventDefault();
		throw new Error("handler");
	});
	_on($scope.b, "click", function() {
		$scope.l();
	});
	_on($scope.c, "click", function(ev) {
		ev.preventDefault();
		$page($scope, $scope.h + 1);
	});
});
const $save = /*@__PURE__*/ _const(11);
function $saveFn2() {}
_resumed.a0 = $saveFn2;
