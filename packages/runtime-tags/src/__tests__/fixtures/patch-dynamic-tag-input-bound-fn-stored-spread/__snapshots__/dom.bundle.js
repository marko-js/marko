// template.marko
const $Show_content__fn__script = _script_patch(_filled_id("a2 e"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const(4, $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content$1("a1", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $anonymous = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("a0 e")] = $anonymous;
