// tags/show-label.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_label#0", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $setup$1 = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$1, "D l", $setup$1);

// tags/v:show-label.marko.register-default.js
_resumed["__tests__/tags/show-label.marko"] = show_label_default;

// template.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Tag = _let("Tag/5", ($scope) => $dynamicTag($scope, $scope.Tag));
const $input_on = ($scope, input_on) => $Tag($scope, input_on ? show_label_default : null);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$Tag($scope, null);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
