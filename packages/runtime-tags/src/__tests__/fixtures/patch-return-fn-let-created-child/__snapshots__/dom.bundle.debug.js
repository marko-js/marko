// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_title = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_title$1($scope["#childScope/0"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_title._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, $_return($scope)));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_bind_resume("__tests__/tags/make.marko_0/_return input_title", $_return);
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/holder.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=call>call</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}& b`)("");
const $held = _fill_let_resume("__tests__/tags/holder.marko_0_held#7/fill", "held/7");
const $fn = _var_resume("__tests__/tags/holder.marko_0_fn#6/var", $held);
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $setup__script = _script("__tests__/tags/holder.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.held();
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $fn);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, $walks, $setup, $input);
