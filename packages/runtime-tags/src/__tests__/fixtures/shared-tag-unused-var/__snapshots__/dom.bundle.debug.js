// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)("D l", "D l");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_name($scope["#childScope/0"], "a");
	$setup$1($scope["#childScope/1"]);
	$input_name($scope["#childScope/1"], "b");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/tracker.marko
const $template = "<span> </span>";
const $walks = "D l";
_shared_ready("__tests__/tags/tracker.marko_0_#shared#1/shared");
const $shared_content__setup__script = _script("__tests__/tags/tracker.marko_1", ($scope) => console.log("tracking"));
const $shared_content__setup = ($scope) => {
	_return($scope, 1);
	$shared_content__setup__script($scope);
};
const $shared = /*@__PURE__*/ _shared("#shared/1", "__tests__/tags/tracker.marko_0_#shared#1/shared", 0, 0, 0, $shared_content__setup);
const $setup = $shared;
const $input_name = ($scope, input_name) => _text($scope["#text/0"], input_name);
const $input = ($scope, input) => $input_name($scope, input.name);
var tracker_default = /*@__PURE__*/ _template("__tests__/tags/tracker.marko", $template, "D l", $setup, $input);
