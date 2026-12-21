// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("b0 e")] = $fn;

// template.marko
const $if_content__fn__script = _script_patch(_filled_id("a1 ^d"), ($scope) => $scope.a.onclick = $scope._.d);
const $if_content__fn = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, $if_content__fn__script));
const $wrap_content__if = /*@__PURE__*/ _if(0, "<button class=call>call</button>", " ", $if_content__fn);
const $wrap_content__fn = /*@__PURE__*/ _const(3, ($scope) => {
	$wrap_content__if($scope, $scope.d ? 0 : 1);
	$if_content__fn($scope);
});
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fn($scope, $params2[0].fn);
const $wrap_content = _content$1("a0", "<!><!><!>", "b%", 0, $wrap_content__$params);
