// template.marko
const $catch_content2 = _content("a0", "inner");
const $try_content2__setup = ($scope) => {
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
};
const $catch_content = _content("a1", "outer");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<script>window.fromInner = 1<\/script><style>.f { color: navy }</style>", " b ", $try_content2__setup, 0, $catch_content2), 0, $catch_content));
const $show = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
