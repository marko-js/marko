// template.marko
function boom(message) {
	throw new Error(message);
}
const $catch_content__setup = ($scope) => _text($scope.a, boom("catch"));
const $catch_content = _content("a2", "<i>caught <!></i>", "Db%", $catch_content__setup);
const $try_content__fail = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.b, $scope._.c ? boom("body") : "ok"), 0, "a1");
const $try_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.handler = "ran";
}));
const $fail = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__fail));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$fail($scope, true);
}));
