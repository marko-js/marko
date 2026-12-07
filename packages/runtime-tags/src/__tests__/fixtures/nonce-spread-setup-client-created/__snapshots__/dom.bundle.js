// template.marko
const attrs = { "data-x": "x" };
const ownAttrs = { nonce: "own" };
const $if_content__setup__script = _script("a0", ($scope) => {
	_attrs_script($scope, "a");
	_attrs_script($scope, "b");
});
const $if_content__setup = ($scope) => {
	_attrs($scope, "a", {
		nonce: $scope.$.cspNonce,
		...attrs
	});
	_attrs($scope, "b", {
		nonce: $scope.$.cspNonce,
		...ownAttrs
	});
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(1, "<style>.f { color: olive }</style><style>.g { color: navy }</style>", " b ", $if_content__setup);
const $show = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
