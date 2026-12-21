// tags/show-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_label#0", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $setup$2 = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$2, "D l", $setup$2);

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $input_tag_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_tag = $dynamicTag;
const $input$1 = ($scope, input) => $input_tag($scope, input.tag);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, "b%c", 0, $input$1);

// tags/v:show-label.marko.register-default.js
_resumed["__tests__/tags/show-label.marko"] = show_label_default;

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button></button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $Tag = /*@__PURE__*/ _fill("__tests__/template.marko/fill/Tag#1", /*@__PURE__*/ _fill_let("Tag/5", ($scope) => $input_tag($scope["#childScope/1"], $scope.Tag)));
const $input_on = ($scope, input_on) => $Tag($scope, input_on ? show_label_default : null);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$Tag($scope, null);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
