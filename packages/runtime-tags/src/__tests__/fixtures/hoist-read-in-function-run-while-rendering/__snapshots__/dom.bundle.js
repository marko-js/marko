// template.marko
const $a_getter = _hoist_resume("a1", 6);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		console.log($scope.f());
	});
	_on($scope.b, "click", function() {
		const direct = $a_getter($scope);
		console.log(direct());
	});
});
const $a = ($scope) => () => $scope.d;
_resumed.a0 = $a;
