// tags/child.marko
const $input_fn__script = _script_patch(_filled_id("b0 d"), ($scope) => {
	{
		const el = $scope.a;
		const f = $scope.d;
		el.textContent = f();
		console.log((el.f === f ? "same:" : "new:") + f());
		el.f = f;
	}
});

// template.marko
function $fn2() {
	return "b";
}
const $fn = ($scope) => () => "a:" + $scope.e;
_resumed.a1 = $fn2;
_resumed[_filled_id("a0 e")] = $fn;
