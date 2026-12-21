// template.marko
const $fn3__script = _script_patch(_filled_id("a2 g"), ($scope) => {
	{
		const el = $scope.a;
		el.textContent = $scope.g();
		console.log((el.fn === $scope.g ? "same:" : "new:") + $scope.g());
		el.fn = $scope.g;
	}
});
function $fn2() {
	return "b";
}
const $fn = ($scope) => () => "a:" + $scope.e;
_resumed.a1 = $fn2;
_resumed[_filled_id("a0 e")] = $fn;
