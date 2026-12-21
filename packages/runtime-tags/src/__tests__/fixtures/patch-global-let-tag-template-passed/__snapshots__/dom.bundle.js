// tags/show-label.marko
const $template = "<i> </i>";
const $walks = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("c0", ($scope) => _text($scope.a, $scope.$.label), "label");
const $setup = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("c", $template, "D l", $setup);

// tags/holder.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_tag = $dynamicTag;

// tags/v:show-label.marko.register-default.js
_resumed.c = show_label_default;

// template.marko
const $Tag = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_tag($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$Tag($scope, null);
}));
