// template.marko
const $Lazy_content__fn__script = _script_patch(_filled_id("b1 e"), ($scope) => {
	{
		const el = $scope.b;
		el.textContent += el.fn === $scope.e ? "same;" : "new;";
		el.fn = $scope.a.onclick = $scope.e;
	}
});
const $Lazy_content__fn = /*@__PURE__*/ _const(4, $Lazy_content__fn__script);
const $Lazy_content__$params = ($scope, $params2) => $Lazy_content__fn($scope, $params2[0].fn);
const $Lazy_content = _content("b0", "<button class=call>call</button><pre></pre>", " b ", 0, $Lazy_content__$params);

// lazy.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("a0 e")] = $fn;
