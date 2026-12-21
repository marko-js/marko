// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $go2 = /*@__PURE__*/ _const("go", ($scope) => _return($scope, { go: $scope.go }));
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => $go2($scope, $go($scope)));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$go#0 input_title")] = $go;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<button class=call>call</button><pre></pre>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b b b`)("");
const $api = _var_resume("__tests__/template.marko/var/api#0", ($scope, api) => $api_go($scope, api?.go));
const $api_go__script = _script_patch(_filled_id("__tests__/template.marko/effect/api_go#1 api_go"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/3"]);
		el.textContent += el.fn === $scope.api_go ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/2"]).onclick = $scope.api_go;
	}
});
const $api_go = /*@__PURE__*/ _const("api_go", $api_go__script);
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $api);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
