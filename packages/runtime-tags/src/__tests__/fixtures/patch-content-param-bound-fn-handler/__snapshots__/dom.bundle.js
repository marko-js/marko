// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("b0 e")] = $fn;

// template.marko
const $wrap_content__fn__script = _script_patch(_filled_id("a1 d"), ($scope) => _on($scope.a, "click", $scope.d));
const $wrap_content__fn = /*@__PURE__*/ _const(3, $wrap_content__fn__script);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fn($scope, $params2[0].fn);
const $wrap_content = _content$1("a0", "<button class=call>call</button>", " ", 0, $wrap_content__$params);
