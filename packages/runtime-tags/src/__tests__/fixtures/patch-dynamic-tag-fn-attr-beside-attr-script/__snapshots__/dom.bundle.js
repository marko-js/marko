// tags/child.marko
const $input_fn__script = _script_patch(_filled_id("b0 f"), ($scope) => {
	{
		const el = $scope.b;
		const f = $scope.f;
		el.textContent = f();
		console.log((el.f === f ? "same:" : "new:") + f());
		el.f = f;
	}
});

// template.marko
const $fn = ($scope) => function() {
	return "f:" + $scope.e;
};
_resumed[_filled_id("a0 e")] = $fn;
