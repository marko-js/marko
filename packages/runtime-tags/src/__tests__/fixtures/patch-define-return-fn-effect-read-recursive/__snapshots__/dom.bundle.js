// template.marko
const $if_content__fn__script = _script_patch(_filled_id("a3 e"), ($scope) => {
	{
		const el = $scope.d;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.c.onclick = $scope.e;
	}
});
const $if_content__fn = _var_resume("a2", /*@__PURE__*/ _const(4, $if_content__fn__script));
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e + $scope.d;
};
_resumed[_filled_id("a0 d e")] = $_return;
