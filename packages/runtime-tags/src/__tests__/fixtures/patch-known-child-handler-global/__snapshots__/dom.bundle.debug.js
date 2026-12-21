// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup__$global_title = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_title#0", ($scope) => $input_title($scope["#childScope/0"], $scope.$global.title), "title");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup__$global_title($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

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
