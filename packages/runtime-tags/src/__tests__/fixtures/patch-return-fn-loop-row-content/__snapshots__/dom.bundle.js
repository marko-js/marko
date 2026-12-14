// tags/make.marko
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.c;
};
_bind_resume("c0 c", $_return);

// tags/list.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(2);
const $for_content__input_content__OR__fn = /*@__PURE__*/ _or(7, ($scope) => $for_content__dynamicTag($scope, $scope._.e, ($_) => ({ fn: $scope.g })), "b1", 1, 1);
const $for_content__fn = _var_resume("b0", /*@__PURE__*/ _const(6, $for_content__input_content__OR__fn));

// template.marko
const $list_content__fn__script = _script_patch("a0 e", ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $list_content__fn = /*@__PURE__*/ _const(4, $list_content__fn__script);
const $list_content__$params = ($scope, $params2) => $list_content__fn($scope, $params2[0].fn);
const $list_content = _content$1("a1", "<button class=call>call</button><pre></pre>", " b ", 0, $list_content__$params);
