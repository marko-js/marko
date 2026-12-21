// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<output id=out></output>${_w0}${_w1}`)("", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&b/${_w1}&`)("", $walks$1);
const $api = _var_resume("__tests__/template.marko/var/api#0", ($scope, api) => $input_api($scope["#childScope/2"], api));
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $api);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, { go: $_return($scope) }));
const $input$1 = ($scope, input) => $input_title($scope, input.title);
const $_return = ($scope) => function() {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$_return#0 input_title")] = $_return;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/user.marko
const $template = "<button class=call>call</button><pre></pre>";
const $walks = " b b";
const $setup = ($_) => {};
const $input_api_go__script = _script_patch(_filled_id("__tests__/tags/user.marko/effect/input_api_go#0 input_api_go"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.input_api_go ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.input_api_go;
	}
});
const $input_api_go = /*@__PURE__*/ _const("input_api_go", $input_api_go__script);
const $input = ($scope, input) => $input_api($scope, input.api);
const $input_api = ($scope, input_api) => $input_api_go($scope, input_api?.go);
var user_default = /*@__PURE__*/ _template("__tests__/tags/user.marko", $template, $walks, 0, $input);
