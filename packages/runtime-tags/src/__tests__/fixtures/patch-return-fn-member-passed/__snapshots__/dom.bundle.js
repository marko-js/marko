// tags/make.marko
const $_return = ($scope) => function() {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $_return;

// tags/reader.marko
const $input_fn__script = _script_patch(_filled_id("c0 e"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
