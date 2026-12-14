// tags/make.marko
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("c0 c", $_return);

// tags/host.marko
_dynamic_tag_var_resume(0);
const $fn__script = _script("b1", ($scope) => {
	{
		const el = $scope.d;
		el.textContent += el.fn === $scope.j ? "same;" : "new;";
		el.fn = $scope.c.onclick = $scope.j;
	}
});
const $fn = _fill_var_resume("b0", /*@__PURE__*/ _const(9, $fn__script));
