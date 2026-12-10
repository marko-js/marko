// template.marko
const $if_content__fn__script = _script_patch("a2 e", ($scope) => {
	{
		const el = $scope.d;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.c.onclick = $scope.e;
	}
});
const $if_content__fn = _var_resume("a1", /*@__PURE__*/ _const(4, $if_content__fn__script));
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e + $scope.d;
};
_bind_resume("a0 d e", $_return);
