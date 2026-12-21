// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $api2 = _fill_resume("__tests__/tags/make.marko/fill/api#1", /*@__PURE__*/ _fill_let("api/3", ($scope) => _return($scope, $scope.api)));
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => $api2($scope, { go: $api$1($scope) }));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $api$1 = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed["__tests__/tags/make.marko/fn/$api#0"] = $api$1;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<button class=call>call</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b b`)("");
const $api = _var_resume("__tests__/template.marko/var/api#0", /*@__PURE__*/ _const("api"));
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.api.go();
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $api);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
