// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_on = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_on#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_on$1($scope["#childScope/0"], $scope._.input_on)));
const $if_content__setup = ($scope) => {
	$if_content__input_on._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_on($scope, input.on);
};
const $input_on = /*@__PURE__*/ _const("input_on", $if_content__input_on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/show-label.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/tags/show-label.marko/global/$global_label#0", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $setup$1 = $setup__$global_label;
var show_label_default = /*@__PURE__*/ _template("__tests__/tags/show-label.marko", $template$1, "D l", $setup$1);

// tags/v:show-label.marko.register-default.js
_resumed["__tests__/tags/show-label.marko"] = show_label_default;

// tags/holder.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Tag = _let("Tag/5", ($scope) => $dynamicTag($scope, $scope.Tag));
const $input_on = ($scope, input_on) => $Tag($scope, input_on ? show_label_default : null);
const $setup__script = _script("__tests__/tags/holder.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$Tag($scope, null);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_on($scope, input.on);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, $walks, $setup, $input);
