// template.marko
const $Show_content__fn__script = _script("a2", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const(4, $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content("a1", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_on__OR__input_title__OR__n__OR__Show = /*@__PURE__*/ _or_setup("a4", 7, ($scope) => $dynamicTag($scope, $scope.d ? $scope.g : null, ($_) => ({
	fn: $fn($scope),
	n: $scope.f
})), 3);
const $n = _fill("a3", /*@__PURE__*/ _let(5, $input_on__OR__input_title__OR__n__OR__Show));
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed.a0 = $fn;
