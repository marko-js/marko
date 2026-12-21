// tags/detail.marko
const $template$2 = "<button class=detail>check</button>";
const $walks$2 = " b";
const $setup__script = _script("__tests__/tags/detail.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function(event) {
	const { open, name } = $scope.input;
	event.target.textContent = open ? name : "hidden";
}));
const $setup$2 = $setup__script;
const $input$2 = /*@__PURE__*/ _const("input");
var detail_default = /*@__PURE__*/ _template("__tests__/tags/detail.marko", $template$2, " b", $setup$2, $input$2);

// tags/row.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
}
const $input_open__$global_user = /*@__PURE__*/ _fill_global("__tests__/tags/row.marko/global/$global_user#0", /*@__PURE__*/ _global_or(4, ($scope) => $input$2($scope["#childScope/0"], {
	name: _debug_global_read($scope.$global, "user"),
	open: $scope.input_open
})), "user");
const $input_open = /*@__PURE__*/ _const("input_open", $input_open__$global_user);
const $input$1 = ($scope, input) => $input_open($scope, input.open);
var row_default = /*@__PURE__*/ _template("__tests__/tags/row.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $input_open($scope["#childScope/1"], $scope.open)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__open($scope, !$scope.open);
}));
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/1"]);
	$if_content__open($scope, false);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
