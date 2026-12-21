// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__$global_title = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_title#0", /*@__PURE__*/ _global_or(4, ($scope) => $dynamicTag($scope, $scope.input_on && child_default, ($_) => ({ title: _debug_global_read($scope.$global, "title") }))), "title");
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__$global_title);
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/child.marko
const $template = "<main><h1> </h1><button>read</button></main>";
const $walks = "E l l";
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => _text($scope["#text/0"], $scope.input_title));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function(ev) {
	ev.target.dataset.seen = $scope.input_title;
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
