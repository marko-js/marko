// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $api = ($scope, api) => $api_nested($scope, api.nested);
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => $api($scope, { nested: { go: $go($scope) } }));
const $api_nested = /*@__PURE__*/ _const("api_nested", ($scope) => _return($scope, $scope.api_nested));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$go#0 input_title")] = $go;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<button class=call>call</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b b`)("");
const $r = _var_resume("__tests__/template.marko/var/r#0", ($scope, r) => $r_go($scope, r?.go));
const $r_go = /*@__PURE__*/ _const("r_go");
const $input_title__OR__r_go__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_title+r_go#1 input_title r_go"), ($scope) => _on($scope["#button/2"], "click", $scope.input_title && $scope.r_go));
const $input_title__OR__r_go = $input_title__OR__r_go__script;
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$input_title$1($scope["#childScope/0"], $scope.input_title);
	$input_title__OR__r_go($scope);
});
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $r);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
