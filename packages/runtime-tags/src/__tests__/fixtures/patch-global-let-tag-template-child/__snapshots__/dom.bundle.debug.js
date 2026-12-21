// tags/show-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_label#0", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $setup$2 = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$2, "D l", $setup$2);

// tags/wrap.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<b>${_w0}</b>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l");
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
}
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, $walks$1, $setup$1);

// tags/v:wrap.marko.register-default.js
_resumed["__tests__/tags/wrap.marko"] = wrap_default;

// template.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Tag = _let("Tag/5", ($scope) => $dynamicTag($scope, $scope.Tag));
const $input_on = ($scope, input_on) => $Tag($scope, input_on ? wrap_default : null);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$Tag($scope, null);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
