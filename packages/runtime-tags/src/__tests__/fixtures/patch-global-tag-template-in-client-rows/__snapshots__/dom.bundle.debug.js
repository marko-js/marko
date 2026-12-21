// tags/show-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_label#0", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $setup$2 = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$2, "D l", $setup$2);

// tags/holder.marko
const $template$1 = "<button></button><!><!>";
const $walks$1 = " b%c";
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__input_tag = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/input_tag#2", /*@__PURE__*/ _for_closure("#text/1", ($scope) => $for_content__dynamicTag($scope, $scope._.input_tag), 6));
const $for_content__setup = $for_content__input_tag;
const $for = /*@__PURE__*/ _for_of("#text/1", "<!><!><!>", "b%", $for_content__setup);
const $rows = /*@__PURE__*/ _fill("__tests__/tags/holder.marko/fill/rows#1", /*@__PURE__*/ _fill_let("rows/5", ($scope) => $for($scope, [$scope.rows, (row) => row])));
const $setup__script = _script("__tests__/tags/holder.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$rows($scope, [...$scope.rows, $scope.rows.length + 1]);
}));
function $setup$1($scope) {
	$rows($scope, [1]);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_tag($scope, input.tag);
const $input_tag = /*@__PURE__*/ _const("input_tag", $for_content__input_tag);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/v:show-label.marko.register-default.js
_resumed["__tests__/tags/show-label.marko"] = show_label_default;

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_on = ($scope, input_on) => $input_tag($scope["#childScope/0"], input_on ? show_label_default : null);
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
