// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, $_return($scope)));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$_return#0 input_title")] = $_return;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<button class=call>call</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b b`)("");
const $held = _fill_let_change_resume("__tests__/template.marko/fill/held#3", "held/7");
const $fn = _var_resume("__tests__/template.marko/var/fn#1", ($scope, fn) => $held($scope, fn, $valueChange));
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.held();
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $fn);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
function $valueChange(next) {
	console.log(next);
}
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
