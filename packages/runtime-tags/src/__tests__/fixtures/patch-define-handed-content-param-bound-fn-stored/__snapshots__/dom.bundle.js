// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("b0 e")] = $fn;

// template.marko
const $Body_content__input_label__OR__fn__script = _script_patch(_filled_id("a1 ^d e"), ($scope) => {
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
const $Body_content = _content$1("a0", "<button class=call>call</button><pre></pre>", " b ", $Body_content__setup, $Body_content__$params);
