// tags/make.marko
const $save = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("b0 c", $save);

// tags/reader.marko
const $input_fn__OR__input_label__script = _script_patch("c0 e f", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += (el.fn === $scope.e ? "same;" : "new;") + $scope.f;
		el.fn = $scope.a.onclick = $scope.e;
	}
});
