// tags/show-label.marko
const $template = "<i> </i>";
const $walks = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("c0", ($scope) => _text($scope.a, $scope.$.label), "label");
const $setup = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("c", $template, "D l", $setup);

// tags/holder.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__input_tag = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _for_closure(1, ($scope) => $for_content__dynamicTag($scope, $scope._.e), 6));
const $for = /*@__PURE__*/ _for_of(1, "<!><!><!>", "b%", $for_content__input_tag);
const $rows = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f, (row) => row])));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$rows($scope, [...$scope.f, $scope.f.length + 1]);
}));

// tags/v:show-label.marko.register-default.js
_resumed.c = show_label_default;
