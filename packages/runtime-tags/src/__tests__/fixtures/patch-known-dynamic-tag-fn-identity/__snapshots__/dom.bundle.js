// tags/reader.marko
const $input_fn__script = _script_patch(_filled_id("b0 e"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});

// template.marko
const $fn = ($scope) => function() {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("a0 e")] = $fn;
