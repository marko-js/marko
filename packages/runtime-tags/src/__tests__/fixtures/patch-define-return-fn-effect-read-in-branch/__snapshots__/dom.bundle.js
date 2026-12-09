// template.marko
const $if_content__title__script = _script_patch("a4 f", ($scope) => $scope.a.textContent = $scope.f);
const $if_content__fn__script = _script_patch("a3 g", ($scope) => {
	{
		const el = $scope.e;
		el.textContent += el.fn === $scope.g ? "same;" : "new;";
		el.fn = $scope.d.onclick = $scope.g;
	}
});
const $if_content__fn = _var_resume("a2", /*@__PURE__*/ _const(6, $if_content__fn__script));
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("a0 c", $_return);
