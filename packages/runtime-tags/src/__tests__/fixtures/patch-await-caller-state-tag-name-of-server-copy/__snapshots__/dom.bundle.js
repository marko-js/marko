// tags/pick.marko
const Child = _load_template("b", ($_) => import("./child.mjs").then((mod) => mod.default));
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $await_content__input_label__OR__x = /*@__PURE__*/ _or_setup("c2", 4, ($scope) => $await_content__dynamicTag($scope, $scope.d ? "b" : Child, ($_) => ({ label: $scope._.f })));
const $await_content__dynamicTag2 = /*@__PURE__*/ _dynamic_tag(1);
const $await_content__input_label__OR__Tag = /*@__PURE__*/ _or_setup("c3", 6, ($scope) => $await_content__dynamicTag2($scope, $scope.f, ($_) => ({ label: $scope._.f })));
const $await_content__Tag = /*@__PURE__*/ _const(5, $await_content__input_label__OR__Tag);
const $await_content__$params = /* @__PURE__ */ _const(3, ($scope) => {
	$await_content__Tag($scope, $scope.d ? "u" : Child);
	$await_content__input_label__OR__x($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_promise($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve(2));
}));

// tags/child.marko
const $template = "<i> </i>";
const $walks = "D l";
const $input_label = ($scope, input_label) => _text($scope.a, input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("b", $template, "D l", 0, $input);
