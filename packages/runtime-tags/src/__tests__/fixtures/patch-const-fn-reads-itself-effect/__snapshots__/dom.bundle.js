// template.marko
const $fn2__script = _script_patch(_filled_id("a1 e"), ($scope) => {
	{
		const el = $scope.a;
		el.textContent += (el.fn === $scope.e ? "same:" : "new:") + $scope.e(2) + ";";
		el.fn = $scope.e;
	}
});
const $fn = ($scope) => (n) => n > 0 ? $scope.e(n - 1) + $scope.d : 0;
_resumed[_filled_id("a0 d")] = $fn;
