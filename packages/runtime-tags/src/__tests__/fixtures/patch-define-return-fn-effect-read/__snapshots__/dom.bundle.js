// template.marko
const $fn__script = _script_patch("a3 h", ($scope) => {
	{
		const el = $scope.d;
		el.textContent += el.fn === $scope.h ? "same;" : "new;";
		el.fn = $scope.c.onclick = $scope.h;
	}
});
const $fn = _var_resume("a2", /*@__PURE__*/ _const(7, $fn__script));
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("a0 c", $_return);
