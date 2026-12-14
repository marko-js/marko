// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_bind_resume("b0 e", $fn);

// template.marko
const $wrap_content__onCall = _script_patch("a0 d", ($scope) => $scope.a.onclick = $scope.d);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fn($scope, $params2[0].fn);
const $wrap_content__fn = /*@__PURE__*/ _const(3, ($scope) => $wrap_content__onCall($scope, $scope.d));
const $wrap_content = _content$1("a1", "<button class=call>call</button>", " ", 0, $wrap_content__$params);
