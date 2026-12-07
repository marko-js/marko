// template.marko
const $catch_content = _content("a0", "caught");
const $try_content__setup = ($scope) => {
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<script>window.fromTry = 1<\/script><style>.c { color: green }</style>", " b ", $try_content__setup, 0, $catch_content));
const $show = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
