// template.marko
const $Show_content__fn__script = _script_patch("a2 e", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope._.d;
};
_bind_resume("a0 ^d", $fn);
