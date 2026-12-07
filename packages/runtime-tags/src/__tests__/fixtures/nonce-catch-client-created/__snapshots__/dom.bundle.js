// template.marko
function boom() {
	throw new Error("boom");
}
const $catch_content__setup = ($scope) => {
	_attr_nonce($scope, "a");
	_attr_nonce($scope, "b");
};
const $catch_content = _content("a1", "<script>window.fromCatch = 1<\/script><style>.d { color: purple }</style>", " b ", $catch_content__setup);
const $try_content__fail = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, $scope._.c ? boom() : "ok"), 0, "a0");
const $fail = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__fail));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$fail($scope, true);
}));
