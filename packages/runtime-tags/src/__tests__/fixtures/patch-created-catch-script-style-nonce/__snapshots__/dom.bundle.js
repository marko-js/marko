// tags/holder.marko
const $catch_content__input_attrs__script = _script("b0", ($scope) => _attrs_script($scope, "c"));
const $catch_content__input_attrs = /*@__PURE__*/ _closure_get(5, ($scope) => {
	_attrs($scope, "c", {
		nonce: $scope.$.cspNonce,
		...$scope._.d
	});
	$catch_content__input_attrs__script($scope);
}, "b1", 0, "b4", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_attrs($scope);
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
	_attr_nonce($scope, "c");
};
const $catch_content = _content$1("b3", "<script>window.fromCatch = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>", " b b ", $catch_content__setup);
