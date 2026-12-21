// template.marko
const $fn3__script = _script_patch(_filled_id("a4 k"), ($scope) => {
	{
		const el = $scope.a;
		el.textContent = $scope.k();
		console.log((el.fn === $scope.k ? "same:" : "new:") + $scope.k());
		el.fn = $scope.k;
	}
});
function $fn2() {
	return "b";
}
const $fn = ($scope) => () => "a:" + $scope.i($scope.h);
function $format2(v) {
	return "q" + v;
}
const $format = ($scope) => (v) => "p" + v + $scope.e;
_resumed.a3 = $fn2;
_resumed[_filled_id("a2 h i")] = $fn;
_resumed.a1 = $format2;
_resumed[_filled_id("a0 e")] = $format;
