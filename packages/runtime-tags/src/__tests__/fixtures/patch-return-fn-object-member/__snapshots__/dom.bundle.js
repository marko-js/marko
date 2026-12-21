// tags/make.marko
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $go;

// template.marko
const $api = _var_resume("a0", ($scope, api) => $api_go($scope, api?.go));
const $api_go__script = _script_patch(_filled_id("a1 i"), ($scope) => {
	{
		const el = $scope.d;
		el.textContent += el.fn === $scope.i ? "same;" : "new;";
		el.fn = $scope.c.onclick = $scope.i;
	}
});
const $api_go = /*@__PURE__*/ _const(8, $api_go__script);
