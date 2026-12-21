// template.marko
const $fn2__script = _script_patch(_filled_id("a1 e"), ($scope) => {
	{
		const el = $scope.a;
		el.textContent += (el.fn === $scope.e ? "same:" : "new:") + $scope.e() + ";";
		el.fn = $scope.e;
	}
});
const $fn = ($scope) => () => $scope.d;
_resumed[_filled_id("a0 d")] = $fn;
