// template.marko
const Child = /*@__PURE__*/ _load_template("a", ($_) => import("./child.mjs").then((mod) => mod.default));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $n = _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $dynamicTag($scope, $scope.f ? null : Child, ($_) => ({ label: "static" }))));
const $await_promise = /*@__PURE__*/ _await_promise(1);
const $p = _fill("b2", /*@__PURE__*/ _let(6, ($scope) => $await_promise($scope, $scope.g)));

// child.marko
const $template = "<b> </b>";
const $walks = "D l";
const $input_label = ($scope, input_label) => _text($scope.a, input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("a", $template, "D l", 0, $input);
