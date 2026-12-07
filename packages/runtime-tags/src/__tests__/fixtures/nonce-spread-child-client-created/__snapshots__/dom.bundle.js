// tags/styled.marko
const $template = "<script>window.fromChild = 1<\/script><style>.e { color: teal }</style>";
const $walks = " b b";
function $setup($scope) {
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
}
const $input_attrs__script = _script("b0", ($scope) => {
	_attrs_script($scope, "a");
	_attrs_script($scope, "b");
});
const $input_attrs = /*@__PURE__*/ _const(4, ($scope) => {
	_attrs($scope, "a", {
		nonce: $scope.$.cspNonce,
		...$scope.e
	});
	_attrs($scope, "b", {
		nonce: $scope.$.cspNonce,
		...$scope.e
	});
	$input_attrs__script($scope);
});

// template.marko
const $if_content__input_attrs = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_attrs($scope.a, $scope._.e));
const $if_content__setup = ($scope) => {
	$if_content__input_attrs._($scope);
	$setup($scope.a);
};
const $if = /*@__PURE__*/ _if(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $show = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
