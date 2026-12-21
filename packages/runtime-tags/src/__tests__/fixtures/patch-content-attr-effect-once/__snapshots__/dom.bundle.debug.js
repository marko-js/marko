// tags/host.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $extra_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#3", "input_label/5", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/tags/host.marko/subscribers/input_label#4", 0);
const $extra_content__setup__script = _script("__tests__/tags/host.marko/effect#2", ($scope) => console.log("child mount"));
const $extra_content__setup = ($scope) => {
	$extra_content__input_label($scope);
	$extra_content__setup__script($scope);
};
const $extra_content = _content_resume("__tests__/tags/host.marko/content#1", "<em> </em>", "D ", $extra_content__setup);
const $extra__script = _script("__tests__/tags/host.marko/effect/extra#0", ($scope) => console.log("parent mount " + typeof $scope.extra, document.querySelector("em")?.textContent));
const $extra = /*@__PURE__*/ _const("extra", ($scope) => {
	_attr_content($scope, "#div/0", $scope.extra);
	$extra__script($scope);
});
function $setup$1($scope) {
	$extra($scope, { content: $extra_content($scope) });
}
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($extra_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $show = /*@__PURE__*/ _fill("__tests__/template.marko/fill/show#1", /*@__PURE__*/ _fill_let("show/5", ($scope) => $if($scope, $scope.show ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
