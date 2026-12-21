// tags/make.marko
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_resumed[_filled_id("b0 c")] = $go;

// template.marko
const $r = _var_resume("a0", ($scope, r) => $r_go($scope, r?.go));
const $r_go = /*@__PURE__*/ _const(7);
const $input_title__OR__r_go = _script_patch(_filled_id("a1 f h"), ($scope) => _on($scope.c, "click", $scope.f && $scope.h));
