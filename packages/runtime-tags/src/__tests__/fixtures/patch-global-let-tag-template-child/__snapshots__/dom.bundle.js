// tags/show-label.marko
const $template$1 = "<i> </i>";
const $setup__$global_label = /*@__PURE__*/ _fill_global("b0", ($scope) => _text($scope.a, $scope.$.label), "label");
const $setup$1 = $setup__$global_label;

// tags/wrap.marko
const $template = /*@__PURE__*/ ((_w0) => `<b>${_w0}</b>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l");
function $setup($scope) {
	$setup$1($scope.a);
}
var wrap_default = /*@__PURE__*/ _template("c", $template, $walks, $setup);

// tags/v:wrap.marko.register-default.js
_resumed.c = wrap_default;

// template.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $Tag = _let(5, ($scope) => $dynamicTag($scope, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$Tag($scope, null);
}));
