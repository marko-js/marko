// tags/child.marko
const $input_fn__script = _script_patch("b0 d", ($scope) => {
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
const $fn = ($scope) => () => "a:" + $scope.f;
_resumed.a1 = $fn2;
_bind_resume("a0 f", $fn);
