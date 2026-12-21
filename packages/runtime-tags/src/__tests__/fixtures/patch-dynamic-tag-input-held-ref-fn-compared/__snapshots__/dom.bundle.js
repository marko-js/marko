// template.marko
const $Show_content__fn__OR__title__script = _script_patch(_filled_id("a2 e f"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += (el.fn === $scope.e ? "same" : "new") + $scope.f + ";";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $Show_content__fn__OR__title = /*@__PURE__*/ _or(6, $Show_content__fn__OR__title__script);
const $Show_content__fn = /*@__PURE__*/ _const(4, $Show_content__fn__OR__title);
const $Show_content__title = /*@__PURE__*/ _const(5, $Show_content__fn__OR__title);
const $Show_content__$params = ($scope, $params2) => {
	$Show_content__fn($scope, $params2[0].fn);
	$Show_content__title($scope, $params2[0].title);
};
const $Show_content = _content$1("a1", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $f = ($scope) => () => {
	$scope.a.textContent = "v";
};
_resumed.a0 = $f;
