// template.marko
const $Box_content2__fn__script = _script_patch("a3 e", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $Box_content2__fn = /*@__PURE__*/ _const(4, $Box_content2__fn__script);
const $Box_content2__$params = ($scope, $params3) => $Box_content2__fn($scope, $params3[0].fn);
const $Box_content2 = _content$1("a4", "<button class=call>call</button><pre></pre>", " b ", 0, $Box_content2__$params);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.d;
};
_bind_resume("a0 d", $fn);
