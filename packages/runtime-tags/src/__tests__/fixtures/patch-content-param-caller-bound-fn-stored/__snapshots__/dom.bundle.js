// template.marko
const $wrap_content__fn__script = _script_patch("a1 e", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $wrap_content__fn = /*@__PURE__*/ _const(4, $wrap_content__fn__script);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fn($scope, $params2[0].fn);
const $wrap_content = _content$1("a2", "<button class=call>call</button><pre></pre>", " b ", 0, $wrap_content__$params);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_bind_resume("a0 d", $fn);
