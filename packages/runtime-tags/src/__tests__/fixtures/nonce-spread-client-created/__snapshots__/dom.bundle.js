// template.marko
const $if_content__input_attrs__script = _script("a0", ($scope) => {
	_attrs_script($scope, "a");
	_attrs_script($scope, "b");
});
const $if_content__input_attrs = /*@__PURE__*/ _if_closure(1, 0, ($scope) => {
	_attrs($scope, "a", {
		nonce: $scope.$.cspNonce,
		...$scope._.e
	});
	_attrs($scope, "b", {
		nonce: $scope.$.cspNonce,
		...$scope._.e
	});
	$if_content__input_attrs__script($scope);
});
const $if_content__setup = ($scope) => {
	$if_content__input_attrs._($scope);
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
};
const $if = /*@__PURE__*/ _if(1, "<script>window.fromSpread = 1<\/script><style>.b { color: blue }</style>", " b ", $if_content__setup);
const $show = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
