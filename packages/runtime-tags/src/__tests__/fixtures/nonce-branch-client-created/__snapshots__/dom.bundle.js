// template.marko
const $if_content__setup = ($scope) => {
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
};
const $if = /*@__PURE__*/ _if(1, "<script>window.fromBranch = 1<\/script><style>.a { color: red }</style>", " b ", $if_content__setup);
const $show = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
