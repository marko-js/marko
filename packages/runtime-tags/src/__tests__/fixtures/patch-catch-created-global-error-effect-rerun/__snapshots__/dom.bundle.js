// template.marko
const $catch_content__setup = /* @__PURE__ */ _fill_global("a4", ($scope) => _text($scope.a, $scope.$.label), "label");
const $catch_content__err__$global_label = _fill_global("a2", /*@__PURE__*/ _global_or(3, _script_patch("a2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.label, String($scope.c));
})), "label");
const $catch_content = _content$1("a1", "<em> </em>", "D ", $catch_content__setup, /* @__PURE__ */ _const(2, $catch_content__err__$global_label));
