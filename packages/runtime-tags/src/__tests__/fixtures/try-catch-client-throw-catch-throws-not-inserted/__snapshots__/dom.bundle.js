// template.marko
function boom(message) {
	throw new Error(message);
}
const $catch_content2__setup = ($scope) => _text($scope.a, boom("catch"));
const $catch_content2 = _content("a1", "<i>inner</i> ", "b ", $catch_content2__setup);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a2", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content2__fail = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, $scope._._.c ? boom("body") : "ok"), ($scope) => $scope._._, "a0");
const $fail = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content2__fail));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$fail($scope, true);
}));
