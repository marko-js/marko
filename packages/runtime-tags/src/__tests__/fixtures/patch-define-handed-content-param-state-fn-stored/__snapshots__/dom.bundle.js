// tags/wrap.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content__OR__input_title__OR__n = /*@__PURE__*/ _or_setup("b2", 6, ($scope) => $dynamicTag($scope, $scope.d, ($_) => ({ fn: $fn($scope) })), 2);
const $n = _fill("b1", /*@__PURE__*/ _let(5, $input_content__OR__input_title__OR__n));
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e + $scope.f;
};
_resumed.b0 = $fn;

// template.marko
const $Body_content__input_label__OR__fn__script = _script_patch(_filled_id("a1 ^d"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
		el.dataset.label = $scope._.d;
	}
});
const $Body_content__input_label__OR__fn = /*@__PURE__*/ _or_setup("a4", 5, $Body_content__input_label__OR__fn__script);
const $Body_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 6, $Body_content__input_label__OR__fn, 0, "a3", 0);
const $Body_content__setup = $Body_content__input_label;
const $Body_content__fn = /*@__PURE__*/ _const(4, $Body_content__input_label__OR__fn);
const $Body_content__$params = ($scope, $params2) => $Body_content__fn($scope, $params2[0].fn);
const $Body_content = _content("a0", "<button class=call>call</button><pre></pre>", " b ", $Body_content__setup, $Body_content__$params);
