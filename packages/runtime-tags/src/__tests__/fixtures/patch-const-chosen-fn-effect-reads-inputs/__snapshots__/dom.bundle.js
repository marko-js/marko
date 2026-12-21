// template.marko
const $fn3__script = _script_patch(_filled_id("a2 h"), ($scope) => {
	{
		const el = $scope.a;
		el.textContent = $scope.h();
		console.log((el.fn === $scope.h ? "same:" : "new:") + $scope.h());
		el.fn = $scope.h;
	}
});
const $fn2 = ($scope) => () => "b:" + $scope.f;
const $fn = ($scope) => () => "a:" + $scope.e;
_resumed[_filled_id("a1 f")] = $fn2;
_resumed[_filled_id("a0 e")] = $fn;
