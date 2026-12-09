// tags/make.marko
const $_return = ($scope) => function() {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("b0 c", $_return);

// tags/reader.marko
const $input_fn__script = _script_patch("c0 e", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
